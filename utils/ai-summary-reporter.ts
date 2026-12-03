import type { Reporter, FullResult, TestCase, TestResult } from '@playwright/test/reporter';
import * as fs from 'fs';
import * as path from 'path';
import * as crypto from 'crypto';

interface ScreenshotAttachment {
  name: string;
  path?: string;
  body?: Buffer;
  contentType: string;
}

interface FailedTestInfo {
  title: string;
  file: string;
  browser: string;
  error: string;
  screenshots: ScreenshotAttachment[];
}

interface GroupedFailedTestInfo {
  title: string;
  file: string;
  browsers: string[];
  error: string;
  screenshots: ScreenshotAttachment[];
}

interface FailureAnalysisItem {
  specAndScenario: string;
  category: string;
  analysis: string;
  recommendedFix: string;
}

class AISummaryReporter implements Reporter {
  private failedTests: FailedTestInfo[] = [];
  private passedTests: string[] = [];

  private getApiKey(): string | undefined {
    const envPath = path.resolve(process.cwd(), '.env');
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, 'utf-8').replace(/\u0000/g, '');
      const match = content.match(/GEMINI_API_KEY\s*=\s*([^\r\n]+)/);
      if (match) {
        return match[1].replace(/["'\s]/g, '');
      }
    }

    if (process.env.GEMINI_API_KEY) {
      return process.env.GEMINI_API_KEY.replace(/["'\s]/g, '');
    }

    return undefined;
  }

  onTestEnd(test: TestCase, result: TestResult) {
    const fileName = path.basename(test.location.file);
    const browserName = test.parent.project()?.name || 'default';

    if (result.status === 'passed') {
      this.passedTests.push(`[${browserName}] ${fileName} - ${test.title}`);
    } else if (result.status === 'failed' || result.status === 'timedOut') {
      const rawError = result.error?.message || 'Unknown error';
      const cleanError = rawError
        .replace(/\u001b\[[0-9;]*m/g, '')
        .replace(/(token|password|authorization)["':=\s]+[^\s"']+/gi, '$1=***')
        .slice(0, 800);

      const screenshots: ScreenshotAttachment[] = result.attachments
        .filter((att) => att.contentType.startsWith('image/') && (att.path || att.body))
        .map((att) => ({
          name: `[${browserName}] ${att.name || 'screenshot'}`,
          path: att.path,
          body: att.body,
          contentType: att.contentType,
        }));

      this.failedTests.push({
        title: test.title,
        file: fileName,
        browser: browserName,
        error: cleanError,
        screenshots,
      });
    }
  }

  async onEnd(result: FullResult) {
    const allureDir = path.resolve(process.cwd(), 'allure-results');
    if (!fs.existsSync(allureDir)) fs.mkdirSync(allureDir, { recursive: true });

    const passedCount = this.passedTests.length;

    if (this.failedTests.length === 0) {
      const zeroFailDesc = `Release Status: GO (${passedCount}/${passedCount} Tests Passed - 100%)\nAll test flows executed smoothly with zero failures.`;

      this.writeAllureOutputs(
        allureDir,
        `GO - All ${passedCount} tests passed (100%)`,
        'No failures detected',
        zeroFailDesc,
        [],
        []
      );
      return;
    }

    const groupedErrors = this.groupIdenticalFailures(this.failedTests);
    const summary = await this.getAISummaryWithFallback(groupedErrors);

    this.writeAllureOutputs(
      allureDir,
      summary.envSummary,
      summary.envRootCause,
      summary.overviewDescription,
      summary.items,
      groupedErrors
    );
  }

  private async sleep(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  private groupIdenticalFailures(failures: FailedTestInfo[]): GroupedFailedTestInfo[] {
    const groupedMap = new Map<string, GroupedFailedTestInfo>();

    for (const item of failures) {
      const errorSignature = item.error.split('\n')[0].trim();
      const key = `${item.file}::${item.title}::${errorSignature}`;

      if (groupedMap.has(key)) {
        const existing = groupedMap.get(key)!;
        if (!existing.browsers.includes(item.browser)) {
          existing.browsers.push(item.browser);
        }
        existing.screenshots.push(...item.screenshots);
      } else {
        groupedMap.set(key, {
          title: item.title,
          file: item.file,
          browsers: [item.browser],
          error: item.error,
          screenshots: [...item.screenshots],
        });
      }
    }

    return Array.from(groupedMap.values());
  }

  private async getAISummaryWithFallback(groupedErrors: GroupedFailedTestInfo[]) {
    const apiKey = this.getApiKey();
    const passedCount = this.passedTests.length;
    const totalFailed = this.failedTests.length;
    const totalTests = passedCount + totalFailed;
    const passRate = totalTests > 0 ? ((passedCount / totalTests) * 100).toFixed(1) : '0';

    const sampleErrors = groupedErrors.slice(0, 15).map(({ screenshots, ...rest }) => rest);

    if (!apiKey) {
      return this.buildFallbackSummary('No API Key configured', groupedErrors);
    }

    const prompt = `You are a Senior QA Automation Engineer. Analyze ${totalFailed} total failures (grouped into ${groupedErrors.length} unique failure patterns) out of ${totalTests} total Playwright tests (Pass rate: ${passRate}%).
Provide accurate, factual, and specific engineering insights in English based strictly on the provided logs. Do not use any emojis.

STRICT ANALYSIS RULES:
1. Base your diagnosis ONLY on facts present in "Grouped Failed Tests" and "Passed Tests". Never invent causes not supported by the error message.
2. Distinguish Script Issue vs. Real Product Bug objectively: When analyzing "Timeout" or "Locator not found" errors, do NOT automatically assume the backend/application is healthy or blame only the test script. State both possibilities clearly: it could be a test script/locator change OR a real functional/UI bug where the page or API failed to render the expected element.
3. Compare against "Passed Tests" across browsers: If a test passed in one browser (e.g., [chromium]) but failed only in another (e.g., [webkit]), highlight the browser-specific behavior; if it failed across multiple browsers (e.g., [chromium, firefox, webkit]), treat it as a cross-browser issue.
4. Keep "analysis" and "recommendedFix" concise (1-2 sharp sentences) and directly tied to the exact locator or assertion in the error log.

Return ONLY valid JSON with these 4 keys:
1. "envSummary": 1 concise sentence stating the HOLD status, pass rate, and primary broken scenarios (mentioning affected browsers).
2. "envRootCause": 1 concise sentence summarizing the exact root cause categories across the suite.
3. "impactSummary": 1-2 sentences objectively explaining the scope of failures without prematurely declaring the backend healthy when UI elements failed to appear.
4. "items": Array of objects for each unique failed pattern with these exact 4 string keys:
  - "specAndScenario": Format as "[browser1, browser2] filename.spec.ts - Test Scenario Name"
  - "category": One of "Product Bug", "Test Data", "Locator", "UI Overlay", or "Timeout"
  - "analysis": 1-2 factual sentences explaining what exact locator/assertion failed, covering both potential script/locator drift and potential application/rendering failure.
  - "recommendedFix": 1-2 concrete steps to investigate/fix both the locator/script and verify whether the application rendered the element properly.

Passed Tests (for context):
${JSON.stringify(this.passedTests, null, 2)}

Grouped Failed Tests:
${JSON.stringify(sampleErrors, null, 2)}`;

    const models = ['gemini-3.5-flash-lite', 'gemini-2.5-flash'];
    let lastReason = 'Unknown Error';

    for (const model of models) {
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey,
              },
              body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' },
              }),
              signal: AbortSignal.timeout(25000),
            }
          );

          if (response.ok) {
            const data = await response.json();
            const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
            if (!rawText) throw new Error('Empty response');

            const parsed = JSON.parse(rawText);
            const overviewDescription = `Release Status: HOLD (${passedCount}/${totalTests} Passed - ${passRate}%)\n\nImpact Summary: ${parsed.impactSummary}`;

            return {
              envSummary: parsed.envSummary,
              envRootCause: parsed.envRootCause,
              overviewDescription,
              items: (parsed.items || []) as FailureAnalysisItem[],
            };
          }

          lastReason = `API Error HTTP ${response.status} (${model})`;
          const errBody = await response.text();
          console.warn(`[AISummaryReporter] ${model} attempt ${attempt} failed (${response.status}):`, errBody);

          if (response.status === 503 || response.status === 429 || response.status === 500) {
            await this.sleep(2500 * attempt);
            continue;
          }

          return this.buildFallbackSummary(lastReason, groupedErrors);
        } catch (err: any) {
          lastReason = err?.name === 'TimeoutError' ? 'Request Timeout (>25s)' : (err?.message || 'Network Unreachable');
          if (attempt < 2) {
            await this.sleep(2500 * attempt);
            continue;
          }
        }
      }
    }

    return this.buildFallbackSummary(lastReason, groupedErrors);
  }

  private buildFallbackSummary(reason: string, groupedErrors: GroupedFailedTestInfo[]) {
    const firstError = groupedErrors[0];
    const passedCount = this.passedTests.length;
    const totalTests = passedCount + this.failedTests.length;
    const passRate = totalTests > 0 ? ((passedCount / totalTests) * 100).toFixed(1) : '0';

    const items: FailureAnalysisItem[] = groupedErrors.map((t) => ({
      specAndScenario: `[${t.browsers.join(', ')}] ${t.file} - ${t.title}`,
      category: 'Fallback Raw Error',
      analysis: t.error.split('\n')[0],
      recommendedFix: 'Check full test trace/screenshot in the respective test suite.',
    }));

    return {
      envSummary: `HOLD - ${this.failedTests.length} test(s) failed (${reason})`,
      envRootCause: `[${firstError.browsers.join(', ')}] ${firstError.file}: ${firstError.error.split('\n')[0].slice(0, 80)}`,
      overviewDescription: `Fallback Mode Active (${reason})\nRelease Status: HOLD (${passedCount}/${totalTests} Passed - ${passRate}%)`,
      items,
    };
  }

  private writeAllureOutputs(
    allureDir: string,
    envSummary: string,
    envRootCause: string,
    overviewDescription: string,
    items: FailureAnalysisItem[],
    groupedErrors: GroupedFailedTestInfo[]
  ) {
    const envPath = path.join(allureDir, 'environment.properties');
    let existingEnv = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf-8') : '';

    existingEnv = existingEnv
      .split('\n')
      .filter((line) => !line.startsWith('AI_Summary=') && !line.startsWith('AI_Root_Cause='))
      .filter((line) => !line.startsWith('AI_PM_Summary=') && !line.startsWith('AI_Dev_Root_Cause='))
      .join('\n');

    const newEnvLines = `${existingEnv.trim()}\nAI_Summary=${envSummary.replace(/[\r\n=]+/g, ' ')}\nAI_Root_Cause=${envRootCause.replace(/[\r\n=]+/g, ' ')}\n`;
    fs.writeFileSync(envPath, newEnvLines.trim() + '\n');

    const uuid = crypto.randomUUID();
    const now = Date.now();

    const executionSteps = items.map((item, idx) => {
      const matchedGroup = groupedErrors.find(
        (g) => item.specAndScenario.includes(g.file) && item.specAndScenario.includes(g.title)
      );

      const allureAttachments = (matchedGroup?.screenshots || [])
        .map((ss) => {
          const ext = ss.contentType === 'image/jpeg' ? 'jpg' : 'png';
          const attFileName = `${crypto.randomUUID()}-attachment.${ext}`;
          const destPath = path.join(allureDir, attFileName);

          if (ss.path && fs.existsSync(ss.path)) {
            fs.copyFileSync(ss.path, destPath);
          } else if (ss.body) {
            fs.writeFileSync(destPath, ss.body);
          } else {
            return null;
          }

          return {
            name: ss.name,
            source: attFileName,
            type: ss.contentType,
          };
        })
        .filter(Boolean);

      return {
        name: `${item.specAndScenario}  [${item.category}]`,
        status: 'failed',
        stage: 'finished',
        start: now + idx,
        stop: now + idx + 1,
        attachments: allureAttachments,
        steps: [
          {
            name: `Analysis: ${item.analysis}`,
            status: 'passed',
            stage: 'finished',
            start: now + idx,
            stop: now + idx + 1,
          },
          {
            name: `Recommended Fix: ${item.recommendedFix}`,
            status: 'passed',
            stage: 'finished',
            start: now + idx,
            stop: now + idx + 1,
          },
        ],
      };
    });

    const virtualResult = {
      uuid,
      historyId: 'ai-summary-virtual-test',
      name: 'AI Summary',
      fullName: 'AI Summary',
      status: 'unknown',
      stage: 'finished',
      description: overviewDescription,
      steps: executionSteps,
      start: now,
      stop: now + items.length + 1,
      labels: [
        { name: 'epic', value: 'Web Automation' },
        { name: 'suite', value: 'AI Summary' },
        { name: 'feature', value: 'AI Analysis' },
      ],
    };

    fs.writeFileSync(path.join(allureDir, `${uuid}-result.json`), JSON.stringify(virtualResult, null, 2));
  }
}

export default AISummaryReporter;
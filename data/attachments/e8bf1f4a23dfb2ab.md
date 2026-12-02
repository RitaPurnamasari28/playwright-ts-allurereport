# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/signIn.spec.ts >> Sign In without input account information
- Location: tests/signIn.spec.ts:92:5

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: expect(locator).toBeVisible() failed

Locator: locator('a[href=\'/login\']')
Expected: visible
Timeout: 60000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 60000ms
  - waiting for locator('a[href=\'/login\']')

```

```yaml
- heading "This website is under heavy load (queue full)" [level=2]
- paragraph: We're sorry, too many people are accessing this website at the same time. We're working on this problem. Please try again later.
```

# Test source

```ts
  1  | import { expect, Page } from "@playwright/test";
  2  | 
  3  | export class HomePage {
  4  |   constructor(private page: Page) {}
  5  | 
  6  |   async openWebsite() {
  7  |     await this.page.goto("https://automationexercise.com/", {
  8  |       waitUntil: "domcontentloaded",
  9  |     });
  10 | 
  11 |     await this.page.screenshot({
  12 |       path: "reports/homepage.png",
  13 |       fullPage: true,
  14 |     });
  15 | 
> 16 |     await expect(this.page.locator("a[href='/login']")).toBeVisible({
     |                                                         ^ Error: expect(locator).toBeVisible() failed
  17 |       timeout: 60000,
  18 |     });
  19 |   }
  20 | 
  21 |   async clickLogin() {
  22 |     await this.page.locator("a[href='/login']").click();
  23 |   }
  24 | 
  25 |   async clickLogout() {
  26 |     await this.page.locator("a[href='/logout']").click();
  27 |   }
  28 | 
  29 |   async deleteAccount() {
  30 |     await this.page.locator("[data-qa='continue-button']").click();
  31 | 
  32 |     await this.page.locator("a[href='/delete_account']").click();
  33 |   }
  34 | }
  35 | 
```
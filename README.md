# Playwright TypeScript Automation Framework

Automated end-to-end and regression UI testing framework built with **Playwright** and **TypeScript**, implementing the **Page Object Model (POM)** design pattern, **Allure Reporting**, and **AI-powered test failure summaries** using **Google Gemini**.

---

## Tech Stack & Key Features

* **Framework & Language:** Playwright + TypeScript
* **Design Pattern:** Page Object Model (POM) for maintainable and reusable page locators/actions
* **Reporting:** Allure Report for interactive test execution results, screenshots, and step breakdowns
* **AI Test Summary:** Custom reporter (`utils/ai-summary-reporter.ts`) integrated with **Google Gemini API** (with multi-model fallback) to automatically analyze and summarize failed test runs
* **CI/CD:** GitHub Actions workflow (`.github/workflows/playwright.yml`) for automated execution

---

## Project Structure

├── .github/workflows/       # GitHub Actions CI/CD configuration
├── pages/                   # Page Object Model classes (HomePage, LoginPage, ProductsPage, SignInPage)
├── scripts/                 # Helper script for test execution (run-tests.js)
├── tests/                   # Test specs (signIn, login, products, logout, deleteAccount)
├── utils/                   # Allure setup & Gemini AI summary reporter
├── global-setup.ts          # Global environment & Allure executor configuration
├── playwright.config.ts     # Playwright configuration
└── package.json             # Dependencies & npm scripts
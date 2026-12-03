# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/signIn.spec.ts >> Sign In
- Location: tests/signIn.spec.ts:15:5

# Error details

```
TimeoutError: locator.fill: Timeout 30000ms exceeded.
Call log:
  - waiting for locator('[data-qa=\'signup-name\']')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - heading "This website is under heavy load (queue full)" [level=2] [ref=e2]
  - paragraph [ref=e3]: We're sorry, too many people are accessing this website at the same time. We're working on this problem. Please try again later.
```

# Test source

```ts
  1  | import { Page } from "@playwright/test";
  2  | 
  3  | export class SignInPage {
  4  |   constructor(private page: Page) {}
  5  | 
  6  |   async signIn(name: string, email: string) {
> 7  |     await this.page.locator("[data-qa='signup-name']").fill(name);
     |                                                        ^ TimeoutError: locator.fill: Timeout 30000ms exceeded.
  8  |     await this.page.locator("[data-qa='signup-email']").fill(email);
  9  |     await this.page.locator("[data-qa='signup-button']").click();
  10 |   }
  11 | 
  12 |   async infoPassword(password: string) {
  13 |     await this.page.locator("[data-qa='password']").fill(password);
  14 |   }
  15 | 
  16 |   async infoDays(days: string) {
  17 |     await this.page.locator("#days").selectOption(days);
  18 |   }
  19 | 
  20 |   async infoMonth(month: string) {
  21 |     await this.page.locator("#months").selectOption(month);
  22 |   }
  23 | 
  24 |   async infoYear(year: string) {
  25 |     await this.page.locator("#years").selectOption(year);
  26 |   }
  27 | 
  28 |   async checkboxAccountInfo() {
  29 |     await this.page.locator("[name='newsletter']").click();
  30 |     await this.page.locator("[name='optin']").click();
  31 |   }
  32 | 
  33 |   async info(
  34 |     firstName: string,
  35 |     lastName: string,
  36 |     company: string,
  37 |     address: string,
  38 |     address2: string,
  39 |     state: string,
  40 |   ) {
  41 |     await this.page.locator("[id='id_gender2']").click();
  42 |     await this.page.locator("[data-qa='first_name']").fill(firstName);
  43 |     await this.page.locator("[data-qa='last_name']").fill(lastName);
  44 |     await this.page.locator("[data-qa='company']").fill(company);
  45 |     await this.page.locator("[data-qa='address']").fill(address);
  46 |     await this.page.locator("[data-qa='address2']").fill(address2);
  47 |     await this.page.locator("[data-qa='state']").fill(state);
  48 |   }
  49 | 
  50 |   async infoCountry(country: string) {
  51 |     await this.page.locator("#country").selectOption(country);
  52 |   }
  53 | 
  54 |   async info2(city: string, zipCode: string, mobileNumber: string) {
  55 |     await this.page.locator("[data-qa='city']").fill(city);
  56 |     await this.page.locator("[data-qa='zipcode']").fill(zipCode);
  57 |     await this.page.locator("[data-qa='mobile_number']").fill(mobileNumber);
  58 |     await this.page.locator("[data-qa='create-account']").click();
  59 |   }
  60 | }
  61 | 
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/testFail.spec.ts >> test login failed
- Location: tests/testFail.spec.ts:8:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('text=Logged in as')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('text=Logged in as')

```

```yaml
- banner:
  - link "Website for automation practice":
    - /url: /
    - img "Website for automation practice"
  - list:
    - listitem:
      - link " Home":
        - /url: /
    - listitem:
      - link " Products":
        - /url: /products
    - listitem:
      - link " Cart":
        - /url: /view_cart
    - listitem:
      - link " Signup / Login":
        - /url: /login
    - listitem:
      - link " Test Cases":
        - /url: /test_cases
    - listitem:
      - link " API Testing":
        - /url: /api_list
    - listitem:
      - link " Video Tutorials":
        - /url: https://www.youtube.com/c/AutomationExercise
    - listitem:
      - link " Contact us":
        - /url: /contact_us
- heading "Login to your account" [level=2]
- textbox "Email Address": testingninura@gmail.com
- textbox "Password"
- button "Login"
- heading "OR" [level=2]
- heading "New User Signup!" [level=2]
- textbox "Name"
- textbox "Email Address"
- button "Signup"
- contentinfo:
  - heading "Subscription" [level=2]
  - textbox "Your email address"
  - button ""
  - paragraph: Get the most recent updates from our site and be updated your self...
  - paragraph:
    - text: Copyright © 2021 All rights reserved
    - link "File a Trademark":
      - img
      - text: File a Trademark
- insertion:
  - heading "These are topics related to the article that might interest you" [level=2]: Discover more
  - link "Secure Login Solutions"
  - link "User Authentication Services"
  - link "Automation Platform Tools"
```

# Test source

```ts
  1  | import { test, expect } from "../utils/allure";
  2  | 
  3  | import { HomePage } from '../pages/HomePage';
  4  | 
  5  | import { LoginPage } from '../pages/LoginPage';
  6  | import { ProductsPage } from "../pages/ProductsPage";
  7  | 
  8  | test("test login failed", async ({ page }) => {
  9  |   const home = new HomePage(page);
  10 | const login=new LoginPage(page);
  11 | await home.openWebsite();
  12 | await home.clickLogin();
  13 | await login.login("testingninura@gmail.com","");
> 14 | await expect(page.locator("text=Logged in as")).toBeVisible();
     |                                                 ^ Error: expect(locator).toBeVisible() failed
  15 | });
  16 | 
  17 | test("Test Fail Checkout product", async ({ page }) => {
  18 |   const home = new HomePage(page);
  19 |   const product = new ProductsPage(page);
  20 |   await test.step("Open Website and login", async () => {
  21 |     await home.openWebsite();
  22 |     const login = new LoginPage(page);
  23 |     await home.clickLogin();
  24 |     await login.login("testingninura@gmail.com", "5465765Qwert/-");
  25 |   });
  26 | 
  27 |   await test.step("Verify successful login", async () => {
  28 |     await expect(page.locator("text=Logged in as")).toBeVisible();
  29 |   });
  30 | 
  31 |   await test.step("search product, add to cart and proceed to checkout", async () => {
  32 |     await page.locator("a[href='/products']").click();
  33 |     await product.search("Blue shirt");
  34 |     await page.locator("[href='/product_details/1']").click();
  35 |     await product.addToCart();
  36 |     await product.viewcart();
  37 |     await product.btnProceedToCheckout();
  38 |   });
  39 | 
  40 |   await test.step("Click place order button without input order message", async () => {
  41 |     await product.orderMessage("");
  42 |     await product.placeOrder();
  43 |   });
  44 |   
  45 |   await test.step("Verify alert messahe appear", async () => {
  46 |     await expect(page.locator("text=Pay and Confirm Order")).toBeVisible();
  47 |   });
  48 | });
  49 | 
```
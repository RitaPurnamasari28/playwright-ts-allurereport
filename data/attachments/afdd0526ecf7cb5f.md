# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/signIn.spec.ts >> Sign In without input name and email
- Location: tests/signIn.spec.ts:119:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Please fill out this field."
Received: "Fill out this field"
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - link "Website for automation practice" [ref=e8]:
        - /url: /
        - img "Website for automation practice" [ref=e9]
      - list [ref=e12]:
        - listitem [ref=e13]:
          - link " Home" [ref=e14]:
            - /url: /
            - generic [ref=e15]: 
            - text: Home
        - listitem [ref=e16]:
          - link " Products" [ref=e17]:
            - /url: /products
            - generic [ref=e18]: 
            - text: Products
        - listitem [ref=e19]:
          - link " Cart" [ref=e20]:
            - /url: /view_cart
            - generic [ref=e21]: 
            - text: Cart
        - listitem [ref=e22]:
          - link " Signup / Login" [ref=e23]:
            - /url: /login
            - generic [ref=e24]: 
            - text: Signup / Login
        - listitem [ref=e25]:
          - link " Test Cases" [ref=e26]:
            - /url: /test_cases
            - generic [ref=e27]: 
            - text: Test Cases
        - listitem [ref=e28]:
          - link " API Testing" [ref=e29]:
            - /url: /api_list
            - generic [ref=e30]: 
            - text: API Testing
        - listitem [ref=e31]:
          - link " Video Tutorials" [ref=e32]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=e33]: 
            - text: Video Tutorials
        - listitem [ref=e34]:
          - link " Contact us" [ref=e35]:
            - /url: /contact_us
            - generic [ref=e36]: 
            - text: Contact us
  - generic [ref=e39]:
    - generic [ref=e41]:
      - heading "Login to your account" [level=2] [ref=e42]
      - generic [ref=e43]:
        - generic: qCmjUKxElu7SKWLWq4b5fmqSWvrGGqfoYpGHY2DLFugA48MEdZSJ5srJxHTMNYqQ
        - textbox "Email Address" [ref=e44]
        - textbox "Password" [ref=e45]
        - button "Login" [ref=e46] [cursor=pointer]
    - heading "OR" [level=2] [ref=e48]
    - generic [ref=e50]:
      - heading "New User Signup!" [level=2] [ref=e51]
      - generic [ref=e52]:
        - generic: qCmjUKxElu7SKWLWq4b5fmqSWvrGGqfoYpGHY2DLFugA48MEdZSJ5srJxHTMNYqQ
        - textbox "Name" [active] [ref=e53]
        - textbox "Email Address" [ref=e54]
        - generic: signup
        - button "Signup" [ref=e55] [cursor=pointer]
  - contentinfo [ref=e56]:
    - generic [ref=e61]:
      - heading "Subscription" [level=2] [ref=e62]
      - generic [ref=e63]:
        - textbox "Your email address" [ref=e64]
        - button "" [ref=e65] [cursor=pointer]:
          - generic [ref=e66]: 
        - paragraph [ref=e67]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
          - link "Browse Reference" [ref=e68] [cursor=pointer]:
            - img [ref=e70]
            - text: Browse Reference
    - paragraph [ref=e75]: Copyright © 2021 All rights reserved
  - text: 
```

# Test source

```ts
  37  |       "UCC",
  38  |       "Manggis Street NO. 45",
  39  |       "Papaya street No 90",
  40  |       "one",
  41  |     );
  42  |     await signIn.infoCountry("Singapore");
  43  |     await signIn.info2("Waterway park", "675656", "6534215");
  44  |   });
  45  | 
  46  |   await test.step("Verify account successfully created", async () => {
  47  |     await expect(page.locator("text=Account Created!")).toBeVisible();
  48  |   });
  49  | });
  50  | 
  51  | test("Sign In use registered email", async ({ page }) => {
  52  |   const home = new HomePage(page);
  53  |   const signIn = new SignInPage(page);
  54  |   await test.step("Open Website and open login page", async () => {
  55  |     await home.openWebsite();
  56  |     await home.clickLogin();
  57  |   });
  58  | 
  59  |   await test.step(`Input name, input registered email and click signup button`, async () => {
  60  |     await signIn.signIn("Nadia", "testingninura@gmail.com");
  61  |   });
  62  | 
  63  |   await test.step("Verify alert message appear", async () => {
  64  |     await expect(
  65  |       page.locator("text=Email Address already exist!"),
  66  |     ).toBeVisible();
  67  |   });
  68  | });
  69  | 
  70  | test("Sign In with invalid email", async ({ page }) => {
  71  |   const home = new HomePage(page);
  72  |   const signIn = new SignInPage(page);
  73  |   await test.step("Open Website and open login page", async () => {
  74  |     await home.openWebsite();
  75  |     await home.clickLogin();
  76  |   });
  77  | 
  78  |   await test.step(`Input name, input invalid email and click signup button`, async () => {
  79  |     await signIn.signIn("Nadia", "testingnin");
  80  |   });
  81  | 
  82  |   await test.step(`Verify error message appear`, async () => {
  83  |     const email = page.locator("[data-qa='signup-email']");
  84  |     const validationMessage = await email.evaluate(
  85  |       (el: HTMLInputElement) => el.validationMessage,
  86  |     );
  87  |     expect(validationMessage).toContain("Please include an '@'");
  88  |   });
  89  | });
  90  | 
  91  | test("Sign In without input account information", async ({ page }) => {
  92  |   const home = new HomePage(page);
  93  |   const signIn = new SignInPage(page);
  94  |   await test.step("Open Website and open login page", async () => {
  95  |     await home.openWebsite();
  96  |     await home.clickLogin();
  97  |   });
  98  | 
  99  |   await test.step(`Input name, email: ${email1} and click signup button`, async () => {
  100 |     await signIn.signIn("Ninura", email1);
  101 |   });
  102 | 
  103 |   await test.step("Click create account button without input account information", async () => {
  104 |     await expect(page.locator("text=Enter Account Information")).toBeVisible();
  105 | 
  106 |     await page.locator("[data-qa='create-account']").click();
  107 |   });
  108 | 
  109 |   await test.step("Verify error message appear", async () => {
  110 |     const password = page.locator("[data-qa='password']");
  111 |     const message = await password.evaluate((el: HTMLInputElement) => {
  112 |       return el.validationMessage;
  113 |     });
  114 | 
  115 |     expect(message).toBe("Please fill out this field.");
  116 |   });
  117 | });
  118 | 
  119 | test("Sign In without input name and email", async ({ page }) => {
  120 |   const home = new HomePage(page);
  121 |   const signIn = new SignInPage(page);
  122 |   await test.step("Open Website and open login page", async () => {
  123 |     await home.openWebsite();
  124 |     await home.clickLogin();
  125 |   });
  126 | 
  127 |   await test.step("Click signup button without inputting name and email", async () => {
  128 |     await page.locator("[data-qa='signup-button']").click();
  129 |   });
  130 | 
  131 |   await test.step("Verify error message appear", async () => {
  132 |     const signupName = page.locator("[data-qa='signup-name']");
  133 |     const message = await signupName.evaluate((el: HTMLInputElement) => {
  134 |       return el.validationMessage;
  135 |     });
  136 | 
> 137 |     expect(message).toBe("Please fill out this field.");
      |                     ^ Error: expect(received).toBe(expected) // Object.is equality
  138 |   });
  139 | });
  140 | 
  141 | test("Sign In without input first name", async ({ page }) => {
  142 |   const home = new HomePage(page);
  143 |   const signIn = new SignInPage(page);
  144 |   await test.step("Open Website and open login page", async () => {
  145 |     await home.openWebsite();
  146 |     await home.clickLogin();
  147 |   });
  148 | 
  149 |   await test.step(`Input name, email: ${email2} and click signup button`, async () => {
  150 |     await signIn.signIn("Ninura", email2);
  151 |   });
  152 | 
  153 |   await test.step("Input account information but make first name empty", async () => {
  154 |     await expect(page.locator("text=Enter Account Information")).toBeVisible();
  155 |     await signIn.infoPassword("5465765Qwert/-");
  156 |     await signIn.infoDays("22");
  157 |     await signIn.infoMonth("5");
  158 |     await signIn.infoYear("2005");
  159 |     await signIn.checkboxAccountInfo();
  160 |     await signIn.info(
  161 |       "",
  162 |       "kai",
  163 |       "UCC",
  164 |       "Manggis Street NO. 45",
  165 |       "Papaya street No 90",
  166 |       "one",
  167 |     );
  168 |     await signIn.infoCountry("Singapore");
  169 |     await signIn.info2("Waterway park", "675656", "6534215");
  170 |   });
  171 | 
  172 |   await test.step("Verify error message appear", async () => {
  173 |     const firstName = page.locator("[data-qa='first_name']");
  174 |     const message = await firstName.evaluate((el: HTMLInputElement) => {
  175 |       return el.validationMessage;
  176 |     });
  177 |     expect(message).toBe("Please fill out this field.");
  178 |   });
  179 | });
  180 | 
```
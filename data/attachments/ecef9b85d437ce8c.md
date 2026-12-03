# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/products.spec.ts >> Checkout without input card number
- Location: tests/products.spec.ts:150:5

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
- heading "This website is under heavy load (queue full)" [level=2]
- paragraph: We're sorry, too many people are accessing this website at the same time. We're working on this problem. Please try again later.
```

# Test source

```ts
  62  |     await login.login("testingninura@gmail.com", "5465765Qwert/-");
  63  |   });
  64  | 
  65  |   await test.step("Verify successful login", async () => {
  66  |     await expect(page.locator("text=Logged in as")).toBeVisible();
  67  |   });
  68  | 
  69  |   await test.step("search product first product and add to cart", async () => {
  70  |     //Search first product
  71  |     await product.searchProduct();
  72  |     await product.search("Blue Top");
  73  |     //open detail blue top and add to cart
  74  |     await page.locator("[href='/product_details/1']").click();
  75  |     await product.addToCart();
  76  | 
  77  |   });
  78  |   await test.step("search product second product, add to cart and proceed to checkoutall item on the cart", async () => {
  79  |     //search second product
  80  |     await product.searchProduct();
  81  |     await product.search("Winter Top");
  82  | 
  83  |     //open detail winter top and add to cart
  84  |     await page.locator("[href='/product_details/5']").click();
  85  |     await product.addToCart();
  86  |   });
  87  | 
  88  |   await test.step("view cart and proceed to checkout", async () => {
  89  |     await product.viewcart();
  90  |     await product.btnProceedToCheckout();
  91  |   });
  92  | 
  93  |   await test.step("fill in checkout details and place order", async () => {
  94  |     await product.orderMessage("dont sent to wrong address");
  95  |     await product.placeOrder();
  96  |     await product.checkoutProduct("Ninuloh", "432166", "3233", "12", "2030");
  97  |     await product.paybutton();
  98  |   });
  99  | 
  100 |   await test.step("Verify order placement", async () => {
  101 |     await expect(page.locator("text=Order Placed!")).toBeVisible();
  102 |   });
  103 | });
  104 | //test 3
  105 | test("Checkout without input payment details", async ({ page }) => {
  106 |   const home = new HomePage(page);
  107 | 
  108 |   const product = new ProductsPage(page);
  109 |   await test.step("Open Website and login", async () => {
  110 |     await home.openWebsite();
  111 | 
  112 |     const login = new LoginPage(page);
  113 | 
  114 |     await home.clickLogin();
  115 | 
  116 |     await login.login("testingninura@gmail.com", "5465765Qwert/-");
  117 |   });
  118 |   await test.step("Verify successful login", async () => {
  119 |     await expect(page.locator("text=Logged in as")).toBeVisible();
  120 |   });
  121 |   await test.step("search product, add to cart and proceed to checkout", async () => {
  122 |     await page.locator("a[href='/products']").click();
  123 | 
  124 |     await product.search("Blue Top");
  125 | 
  126 |     //open detail blue top
  127 |     await page.locator("[href='/product_details/1']").click();
  128 | 
  129 |     await product.addToCart();
  130 | 
  131 |     await product.viewcart();
  132 | 
  133 |     await product.btnProceedToCheckout();
  134 |   });
  135 |   await test.step("Click payment button without input payment information", async () => {
  136 |     await product.orderMessage("dont sent to wrong address");
  137 |     await product.placeOrder();
  138 |     await product.paybutton();
  139 |   });
  140 |   await test.step("Verify dont move to next page", async () => {
  141 |     // ensure that the page is still on the PAYMENT page
  142 |     await expect(page).toHaveURL('https://automationexercise.com/payment');
  143 |     // ensure next page does not appear on the screen and success message is not visible
  144 |     await expect(page.locator('text=Order Placed!')).toBeHidden();
  145 |     // ensure form for card number is still visible on the screen
  146 |     await expect(page.locator('text=Card Number')).toBeVisible();
  147 |   });
  148 | });
  149 | //test 4
  150 | test("Checkout without input card number", async ({ page }) => {
  151 |   const home = new HomePage(page);
  152 | 
  153 |   const product = new ProductsPage(page);
  154 |   await test.step("Open Website and login", async () => {
  155 |     await home.openWebsite();
  156 |     const login = new LoginPage(page);
  157 |     await home.clickLogin();
  158 |     await login.login("testingninura@gmail.com", "5465765Qwert/-");
  159 |   });
  160 | 
  161 |   await test.step("Verify successful login", async () => {
> 162 |     await expect(page.locator("text=Logged in as")).toBeVisible();
      |                                                     ^ Error: expect(locator).toBeVisible() failed
  163 |   });
  164 | 
  165 |   await test.step("search product, add to cart and proceed to checkout", async () => {
  166 |     await product.searchProduct();
  167 |     await product.search("Blue Top");
  168 |     await page.locator("[href='/product_details/1']").click();
  169 |     await product.addToCart();
  170 |   });
  171 | 
  172 |   await test.step("view cart and proceed to checkout", async () => {
  173 |     await product.viewcart();
  174 |     await product.btnProceedToCheckout();
  175 |   });
  176 | 
  177 |   await test.step("fill in checkout details but make card number empty and place order", async () => {
  178 |     await product.orderMessage("dont sent to wrong address");
  179 |     await product.placeOrder();
  180 |     await product.checkoutProduct("Alexis Loh", "", "333333", "12", "2030");
  181 |     await product.paybutton();
  182 | 
  183 |   });
  184 |   await test.step("Verify dont move to next page", async () => {
  185 |     // ensure that the page is still on the PAYMENT page
  186 |     await expect(page).toHaveURL('https://automationexercise.com/payment');
  187 |     // ensure next page does not appear on the screen and success message is not visible
  188 |     await expect(page.locator('text=Order Placed!')).toBeHidden();
  189 |     // ensure form for card number is still visible on the screen
  190 |     await expect(page.locator('text=Card Number')).toBeVisible();
  191 |   });
  192 | });
  193 | //test 5
  194 | test("Checkout without input order message", async ({ page }) => {
  195 |   const home = new HomePage(page);
  196 |   const product = new ProductsPage(page);
  197 |   await test.step("Open Website and login", async () => {
  198 |     await home.openWebsite();
  199 |     const login = new LoginPage(page);
  200 |     await home.clickLogin();
  201 |     await login.login("testingninura@gmail.com", "5465765Qwert/-");
  202 |   });
  203 | 
  204 |   await test.step("Verify successful login", async () => {
  205 |     await expect(page.locator("text=Logged in as")).toBeVisible();
  206 |   });
  207 | 
  208 |   await test.step("search product, add to cart and proceed to checkout", async () => {
  209 |     await product.searchProduct();
  210 |     await product.search("Blue Top");
  211 |     await page.locator("[href='/product_details/1']").click();
  212 |     await product.addToCart();
  213 |   });
  214 | 
  215 |   await test.step("view cart and proceed to checkout", async () => {
  216 |     await product.viewcart();
  217 |     await product.btnProceedToCheckout();
  218 |   });
  219 | 
  220 |   await test.step("Click place order button without input order message", async () => {
  221 |     await product.orderMessage("");
  222 |     await product.placeOrder();
  223 |   });
  224 | 
  225 |   await test.step("Verify alert messahe appear", async () => {
  226 |     await expect(page.locator("text=Pay and Confirm Order")).toBeVisible();
  227 |   });
  228 | });
  229 | 
```
import { test, expect } from "../utils/allure";

import { HomePage } from "../pages/HomePage";

import { LoginPage } from "../pages/LoginPage";

import { ProductsPage } from "../pages/ProductsPage";
//test 1
test("Checkout flow", async ({ page }) => {
  const home = new HomePage(page);

  const product = new ProductsPage(page);
  await test.step("Open Website and login", async () => {
    await home.openWebsite();
    await page.keyboard.press("Escape");
    const login = new LoginPage(page);
    await home.clickLogin();
    await login.login("testingninura@gmail.com", "5465765Qwert/-");
  });

  await test.step("Verify successful login", async () => {
    await expect(page.locator("text=Logged in as")).toBeVisible();
  });

  await test.step("search product, add to cart and proceed to checkout", async () => {
    await product.searchProduct();
    await product.search("Blue Top");
    await page.locator("[href='/product_details/1']").click();
    await product.addToCart();
  });

  await test.step("view cart and proceed to checkout", async () => {
    await product.viewcart();
    await product.btnProceedToCheckout();
  });

  await test.step("fill in checkout details and place order", async () => {
    await product.orderMessage("dont sent to wrong address");
    await product.placeOrder();
    await product.checkoutProduct(
      "Alexis Loh",
      "4324343",
      "333333",
      "12",
      "2030",
    );
    await product.paybutton();
  });

  await test.step("Verify order placement", async () => {
    await expect(page.locator("text=Order Placed!")).toBeVisible();
  });
});
//test 2
test("checkout 2 items", async ({ page }) => {
  const home = new HomePage(page);
  const product = new ProductsPage(page);
  await test.step("Open Website and login", async () => {
    await home.openWebsite();
    const login = new LoginPage(page);
    await home.clickLogin();
    await login.login("testingninura@gmail.com", "5465765Qwert/-");
  });

  await test.step("Verify successful login", async () => {
    await expect(page.locator("text=Logged in as")).toBeVisible();
  });

  await test.step("search product first product and add to cart", async () => {
    //Search first product
    await product.searchProduct();
    await product.search("Blue Top");
    //open detail blue top and add to cart
    await page.locator("[href='/product_details/1']").click();
    await product.addToCart();

  });
  await test.step("search product second product, add to cart and proceed to checkoutall item on the cart", async () => {
    //search second product
    await product.searchProduct();
    await product.search("Winter Top");

    //open detail winter top and add to cart
    await page.locator("[href='/product_details/5']").click();
    await product.addToCart();
  });

  await test.step("view cart and proceed to checkout", async () => {
    await product.viewcart();
    await product.btnProceedToCheckout();
  });

  await test.step("fill in checkout details and place order", async () => {
    await product.orderMessage("dont sent to wrong address");
    await product.placeOrder();
    await product.checkoutProduct("Ninuloh", "432166", "3233", "12", "2030");
    await product.paybutton();
  });

  await test.step("Verify order placement", async () => {
    await expect(page.locator("text=Order Placed!")).toBeVisible();
  });
});
//test 3
test("Checkout without input payment details", async ({ page }) => {
  const home = new HomePage(page);

  const product = new ProductsPage(page);
  await test.step("Open Website and login", async () => {
    await home.openWebsite();

    const login = new LoginPage(page);

    await home.clickLogin();

    await login.login("testingninura@gmail.com", "5465765Qwert/-");
  });
  await test.step("Verify successful login", async () => {
    await expect(page.locator("text=Logged in as")).toBeVisible();
  });
  await test.step("search product, add to cart and proceed to checkout", async () => {
    await page.locator("a[href='/products']").click();

    await product.search("Blue Top");

    //open detail blue top
    await page.locator("[href='/product_details/1']").click();

    await product.addToCart();

    await product.viewcart();

    await product.btnProceedToCheckout();
  });
  await test.step("Click payment button without input payment information", async () => {
    await product.orderMessage("dont sent to wrong address");
    await product.placeOrder();
    await product.paybutton();
  });
  await test.step("Verify dont move to next page", async () => {
    // ensure that the page is still on the PAYMENT page
    await expect(page).toHaveURL('https://automationexercise.com/payment');
    // ensure next page does not appear on the screen and success message is not visible
    await expect(page.locator('text=Order Placed!')).toBeHidden();
    // ensure form for card number is still visible on the screen
    await expect(page.locator('text=Card Number')).toBeVisible();
  });
});
//test 4
test("Checkout without input card number", async ({ page }) => {
  const home = new HomePage(page);

  const product = new ProductsPage(page);
  await test.step("Open Website and login", async () => {
    await home.openWebsite();
    const login = new LoginPage(page);
    await home.clickLogin();
    await login.login("testingninura@gmail.com", "5465765Qwert/-");
  });

  await test.step("Verify successful login", async () => {
    await expect(page.locator("text=Logged in as")).toBeVisible();
  });

  await test.step("search product, add to cart and proceed to checkout", async () => {
    await product.searchProduct();
    await product.search("Blue Top");
    await page.locator("[href='/product_details/1']").click();
    await product.addToCart();
  });

  await test.step("view cart and proceed to checkout", async () => {
    await product.viewcart();
    await product.btnProceedToCheckout();
  });

  await test.step("fill in checkout details but make card number empty and place order", async () => {
    await product.orderMessage("dont sent to wrong address");
    await product.placeOrder();
    await product.checkoutProduct("Alexis Loh", "", "333333", "12", "2030");
    await product.paybutton();

  });
  await test.step("Verify dont move to next page", async () => {
    // ensure that the page is still on the PAYMENT page
    await expect(page).toHaveURL('https://automationexercise.com/payment');
    // ensure next page does not appear on the screen and success message is not visible
    await expect(page.locator('text=Order Placed!')).toBeHidden();
    // ensure form for card number is still visible on the screen
    await expect(page.locator('text=Card Number')).toBeVisible();
  });
});
//test 5
test("Checkout without input order message", async ({ page }) => {
  const home = new HomePage(page);
  const product = new ProductsPage(page);
  await test.step("Open Website and login", async () => {
    await home.openWebsite();
    const login = new LoginPage(page);
    await home.clickLogin();
    await login.login("testingninura@gmail.com", "5465765Qwert/-");
  });

  await test.step("Verify successful login", async () => {
    await expect(page.locator("text=Logged in as")).toBeVisible();
  });

  await test.step("search product, add to cart and proceed to checkout", async () => {
    await product.searchProduct();
    await product.search("Blue Top");
    await page.locator("[href='/product_details/1']").click();
    await product.addToCart();
  });

  await test.step("view cart and proceed to checkout", async () => {
    await product.viewcart();
    await product.btnProceedToCheckout();
  });

  await test.step("Click place order button without input order message", async () => {
    await product.orderMessage("");
    await product.placeOrder();
  });

  await test.step("Verify alert messahe appear", async () => {
    await expect(page.locator("text=Pay and Confirm Order")).toBeVisible();
  });
});

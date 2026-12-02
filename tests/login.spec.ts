import { test, expect } from "../utils/allure";

import { HomePage } from "../pages/HomePage";

import { LoginPage } from "../pages/LoginPage";
//test 1
test("Login with valid credential", async ({ page }) => {
  const home = new HomePage(page);
  const login = new LoginPage(page);
  await test.step("Open Website and open login page", async () => {
    await home.openWebsite();
    await home.clickLogin();
  });

  await test.step("Input email, password and click login button", async () => {
    await login.login("testingninura@gmail.com", "5465765Qwert/-");
    await expect(page.locator("text=Logged in as")).toBeVisible();
  });

  await test.step("Verify successful login", async () => {
    await expect(page.locator("text=Logged in as")).toBeVisible();
  });
});
//test 2
test("Login with unregistered email", async ({ page }) => {
  const home = new HomePage(page);
  const login = new LoginPage(page);
  await test.step("Open Website and open login page", async () => {
    await home.openWebsite();

    await home.clickLogin();
  });

  await test.step("Input unregistered email, password and click login button", async () => {
    await login.login("asdqwe34@gmail.com", "5465765Qwert/-");
  });

  await test.step("Verify alert for email or password is incorrect appear", async () => {
    await expect(
      page.locator("text=Your email or password is incorrect!"),
    ).toBeVisible();
  });
});
//test 3
test("Login with wrong password", async ({ page }) => {
  const home = new HomePage(page);
  const login = new LoginPage(page);
  await test.step("Open Website and open login page", async () => {
    await home.openWebsite();
    await home.clickLogin();
  });

  await test.step("Input email, incorrect password and click login button", async () => {
    await login.login("testingninura@gmail.com", "12345678");
  });

  await test.step("Verify alert for email or password is incorrect appear", async () => {
    await expect(
      page.locator("text=Your email or password is incorrect!"),
    ).toBeVisible();
  });
});
//test 4
test("Login with invalid email", async ({ page }) => {
  const home = new HomePage(page);
  const login = new LoginPage(page);
  await test.step("Open Website and open login page", async () => {
    await home.openWebsite();
    await home.clickLogin();
  });

  await test.step("Input invalid email, password and click login button", async () => {
    await login.login("testingninura", "5465765Qwert/-");
  });

  await test.step("Verify dont move to home page", async () => {
    // ensure that the page is still on the login page
    await expect(page).toHaveURL('https://automationexercise.com/login');
    // ensure next page does not appear on the screen. Logged in as only vissible after successful login
    await expect(page.locator('text=Logged in as')).toBeHidden();
    // ensure this message appears on the screen. Login to your account is only shown on the login page
    await expect(page.locator('text=Login to your account')).toBeVisible();
});
});
//test 5
test("Login without input email and password", async ({ page }) => {
  const home = new HomePage(page);
  const login = new LoginPage(page);
  await test.step("Open Website and open login page", async () => {
    await home.openWebsite();
    await home.clickLogin();
  });

  await test.step("Verify dont move to home page", async () => {
    // ensure that the page is still on the login page
    await expect(page).toHaveURL('https://automationexercise.com/login');
    // ensure next page does not appear on the screen. Logged in as only vissible after successful login
    await expect(page.locator('text=Logged in as')).toBeHidden();
    // ensure this message appears on the screen. Login to your account is only shown on the login page
    await expect(page.locator('text=Login to your account')).toBeVisible();
  });
});

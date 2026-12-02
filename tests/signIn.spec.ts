import { test, expect } from "../utils/allure";

import { HomePage } from "../pages/HomePage";

import { SignInPage } from "../pages/SignInPage";
const random = Math.floor(Math.random() * 1000000);
const email = `testingninura${random}@gmail.com`;

const random1 = Math.floor(Math.random() * 1000000);
const email1 = `testingninura${random1}@gmail.com`;

const random2 = Math.floor(Math.random() * 1000000);
const email2 = `testingninura${random2}@gmail.com`;
//test 1
test("Sign In", async ({ page }) => {
  const home = new HomePage(page);
  const signIn = new SignInPage(page);
  await test.step("Open Website and open login page", async () => {
    await home.openWebsite();
    await home.clickLogin();
  });

  await test.step(`Input name, email: ${email} and click signup button`, async () => {
    await signIn.signIn("Ninura", email);
  });

  await test.step("Complete account information, personal details and click create account button", async () => {
    await expect(page.locator("text=Enter Account Information")).toBeVisible();
    await signIn.infoPassword("5465765Qwert/-");
    await signIn.infoDays("22");
    await signIn.infoMonth("5");
    await signIn.infoYear("2005");
    await signIn.checkboxAccountInfo();
    await signIn.info(
      "Alexis",
      "Loh",
      "UCC",
      "Manggis Street NO. 45",
      "Papaya street No 90",
      "one",
    );
    await signIn.infoCountry("Singapore");
    await signIn.info2("Waterway park", "675656", "6534215");
  });

  await test.step("Verify account successfully created", async () => {
    await expect(page.locator("text=Account Created!")).toBeVisible();
  });
});
//test 2
test("Sign In use registered email", async ({ page }) => {
  const home = new HomePage(page);
  const signIn = new SignInPage(page);
  await test.step("Open Website and open login page", async () => {
    await home.openWebsite();
    await home.clickLogin();
  });

  await test.step(`Input name, input registered email and click signup button`, async () => {
    await signIn.signIn("Nadia", "testingninura@gmail.com");
  });

  await test.step("Verify alert message appear", async () => {
    await expect(
      page.locator("text=Email Address already exist!"),
    ).toBeVisible();
  });
});
//test 3
test("Sign In with invalid email", async ({ page }) => {
  const home = new HomePage(page);
  const signIn = new SignInPage(page);
  await test.step("Open Website and open login page", async () => {
    await home.openWebsite();
    await home.clickLogin();
  });

  await test.step(`Input name, input invalid email and click signup button`, async () => {
    await signIn.signIn("Nadia", "testingnin");
  });

  await test.step(`Verify signup page dont appear`, async () => {
    // ensure that the page is still on the signin/login page
    await expect(page).toHaveURL('https://automationexercise.com/login');
    // ensure next page does not appear on the screen
    await expect(page.locator('text=Enter Account Information')).toBeHidden();
    // ensure signup page not shown and new user signup message is still visible
    await expect(page.locator('text=New User Signup!')).toBeVisible();
  });
});
//test 4
test("Sign In without input account information", async ({ page }) => {
  const home = new HomePage(page);
  const signIn = new SignInPage(page);
  await test.step("Open Website and open login page", async () => {
    await home.openWebsite();
    await home.clickLogin();
  });

  await test.step(`Input name, email: ${email1} and click signup button`, async () => {
    await signIn.signIn("Ninura", email1);
  });

  await test.step("Click create account button without input account information", async () => {
    await expect(page.locator("text=Enter Account Information")).toBeVisible();

    await page.locator("[data-qa='create-account']").click();
  });

  await test.step("Verify home page dont appear", async () => {
    // ensure that the page is still on the signin/login page
    await expect(page).toHaveURL('https://automationexercise.com/signup');
    // ensure next page does not appear on the screen
    await expect(page.locator('text=Logged in as')).toBeHidden();
    // ensure signup page not shown and new user signup message is still visible
    await expect(page.locator('text=Enter Account Information')).toBeVisible();
  });
});
//test 5
test("Sign In without input name and email", async ({ page }) => {
  const home = new HomePage(page);
  const signIn = new SignInPage(page);
  await test.step("Open Website and open login page", async () => {
    await home.openWebsite();
    await home.clickLogin();
  });

  await test.step("Click signup button without inputting name and email", async () => {
    await page.locator("[data-qa='signup-button']").click();
  });

  await test.step("Verify signup page dont appear", async () => {
    // ensure that the page is still on the signin/login page
    await expect(page).toHaveURL('https://automationexercise.com/login');
    // ensure next page does not appear on the screen
    await expect(page.locator('text=Enter Account Information')).toBeHidden();
    // ensure signup page not shown and new user signup message is still visible
    await expect(page.locator('text=New User Signup!')).toBeVisible();
  });
});
//test 6
test("Sign In without input first name", async ({ page }) => {
  const home = new HomePage(page);
  const signIn = new SignInPage(page);
  await test.step("Open Website and open login page", async () => {
    await home.openWebsite();
    await home.clickLogin();
  });

  await test.step(`Input name, email: ${email2} and click signup button`, async () => {
    await signIn.signIn("Ninura", email2);
  });

  await test.step("Input account information but make first name empty", async () => {
    await expect(page.locator("text=Enter Account Information")).toBeVisible();
    await signIn.infoPassword("5465765Qwert/-");
    await signIn.infoDays("22");
    await signIn.infoMonth("5");
    await signIn.infoYear("2005");
    await signIn.checkboxAccountInfo();
    await signIn.info(
      "",
      "kai",
      "UCC",
      "Manggis Street NO. 45",
      "Papaya street No 90",
      "one",
    );
    await signIn.infoCountry("Singapore");
    await signIn.info2("Waterway park", "675656", "6534215");
  });

  await test.step("Verify signup page dont appear", async () => {
    // ensure that the page is still on the signin/login page
    await expect(page).toHaveURL('https://automationexercise.com/signup');
    // ensure next page does not appear on the screen
    await expect(page.locator('text=Logged in as')).toBeHidden();
    // ensure signup page not shown and new user signup message is still visible
    await expect(page.locator('text=Enter Account Information')).toBeVisible();
  });
});

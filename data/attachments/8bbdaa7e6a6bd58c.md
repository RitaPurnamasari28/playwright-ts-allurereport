# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/signIn.spec.ts >> Sign In without input first name
- Location: tests/signIn.spec.ts:142:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://automationexercise.com/login"
Received: "https://automationexercise.com/signup"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × unexpected value "https://automationexercise.com/signup"

```

```yaml
- banner:
  - link "Website for practice automation":
    - /url: /
    - img "Website for practice automation"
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
- heading "Enter Account Information" [level=2]
- text: Title
- radio "Mr."
- text: Mr.
- radio "Mrs." [checked]
- text: Mrs. Name
- superscript: "*"
- textbox "Name *": Ninura
- text: Email
- superscript: "*"
- textbox "Email *" [disabled]: testingninura164954@gmail.com
- text: Password
- superscript: "*"
- textbox "Password *": 5465765Qwert/-
- text: Date of Birth
- combobox:
  - option "Day"
  - option "1"
  - option "2"
  - option "3"
  - option "4"
  - option "5"
  - option "6"
  - option "7"
  - option "8"
  - option "9"
  - option "10"
  - option "11"
  - option "12"
  - option "13"
  - option "14"
  - option "15"
  - option "16"
  - option "17"
  - option "18"
  - option "19"
  - option "20"
  - option "21"
  - option "22" [selected]
  - option "23"
  - option "24"
  - option "25"
  - option "26"
  - option "27"
  - option "28"
  - option "29"
  - option "30"
  - option "31"
- combobox:
  - option "Month"
  - option "January"
  - option "February"
  - option "March"
  - option "April"
  - option "May" [selected]
  - option "June"
  - option "July"
  - option "August"
  - option "September"
  - option "October"
  - option "November"
  - option "December"
- combobox:
  - option "Year"
  - option "2021"
  - option "2020"
  - option "2019"
  - option "2018"
  - option "2017"
  - option "2016"
  - option "2015"
  - option "2014"
  - option "2013"
  - option "2012"
  - option "2011"
  - option "2010"
  - option "2009"
  - option "2008"
  - option "2007"
  - option "2006"
  - option "2005" [selected]
  - option "2004"
  - option "2003"
  - option "2002"
  - option "2001"
  - option "2000"
  - option "1999"
  - option "1998"
  - option "1997"
  - option "1996"
  - option "1995"
  - option "1994"
  - option "1993"
  - option "1992"
  - option "1991"
  - option "1990"
  - option "1989"
  - option "1988"
  - option "1987"
  - option "1986"
  - option "1985"
  - option "1984"
  - option "1983"
  - option "1982"
  - option "1981"
  - option "1980"
  - option "1979"
  - option "1978"
  - option "1977"
  - option "1976"
  - option "1975"
  - option "1974"
  - option "1973"
  - option "1972"
  - option "1971"
  - option "1970"
  - option "1969"
  - option "1968"
  - option "1967"
  - option "1966"
  - option "1965"
  - option "1964"
  - option "1963"
  - option "1962"
  - option "1961"
  - option "1960"
  - option "1959"
  - option "1958"
  - option "1957"
  - option "1956"
  - option "1955"
  - option "1954"
  - option "1953"
  - option "1952"
  - option "1951"
  - option "1950"
  - option "1949"
  - option "1948"
  - option "1947"
  - option "1946"
  - option "1945"
  - option "1944"
  - option "1943"
  - option "1942"
  - option "1941"
  - option "1940"
  - option "1939"
  - option "1938"
  - option "1937"
  - option "1936"
  - option "1935"
  - option "1934"
  - option "1933"
  - option "1932"
  - option "1931"
  - option "1930"
  - option "1929"
  - option "1928"
  - option "1927"
  - option "1926"
  - option "1925"
  - option "1924"
  - option "1923"
  - option "1922"
  - option "1921"
  - option "1920"
  - option "1919"
  - option "1918"
  - option "1917"
  - option "1916"
  - option "1915"
  - option "1914"
  - option "1913"
  - option "1912"
  - option "1911"
  - option "1910"
  - option "1909"
  - option "1908"
  - option "1907"
  - option "1906"
  - option "1905"
  - option "1904"
  - option "1903"
  - option "1902"
  - option "1901"
  - option "1900"
- checkbox "Sign up for our newsletter!" [checked]
- text: Sign up for our newsletter!
- checkbox "Receive special offers from our partners!" [checked]
- text: Receive special offers from our partners!
- heading "Address Information" [level=2]
- paragraph:
  - text: First name
  - superscript: "*"
  - textbox "First name *"
- paragraph:
  - text: Last name
  - superscript: "*"
  - textbox "Last name *": kai
- paragraph:
  - text: Company
  - textbox "Company": UCC
- paragraph:
  - text: Address
  - superscript: "*"
  - text: (Street address, P.O. Box, Company name, etc.)
  - textbox "Address * (Street address, P.O. Box, Company name, etc.)": Manggis Street NO. 45
- paragraph:
  - text: Address 2
  - textbox "Address 2": Papaya street No 90
- paragraph:
  - text: Country
  - superscript: "*"
  - combobox "Country *":
    - option "India"
    - option "United States"
    - option "Canada"
    - option "Australia"
    - option "Israel"
    - option "New Zealand"
    - option "Singapore" [selected]
- paragraph:
  - text: State
  - superscript: "*"
  - textbox "State *": one
- paragraph:
  - text: City
  - superscript: "*"
  - textbox "City * Zipcode *": Waterway park
- paragraph:
  - text: Zipcode
  - superscript: "*"
  - textbox: "675656"
- paragraph:
  - text: Mobile Number
  - superscript: "*"
  - textbox "Mobile Number *": "6534215"
- button "Create Account"
- insertion:
  - heading "These are topics related to the article that might interest you" [level=2]: Discover more
  - link "Automation Platform Subscription"
  - link "Automation Consulting Service"
  - link "Automation Software Tools"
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
- link "":
  - /url: "#top"
- insertion:
  - heading "These are topics related to the article that might interest you" [level=2]: Discover more
  - link "Secure Login Solutions"
  - link "User Authentication Service"
  - link "Signup Flow Optimization"
```

# Test source

```ts
  75  |     await home.clickLogin();
  76  |   });
  77  | 
  78  |   await test.step(`Input name, input invalid email and click signup button`, async () => {
  79  |     await signIn.signIn("Nadia", "testingnin");
  80  |   });
  81  | 
  82  |   await test.step(`Verify signup page dont appear`, async () => {
  83  |     // ensure that the page is still on the signin/login page
  84  |     await expect(page).toHaveURL('https://automationexercise.com/login');
  85  |     // ensure next page does not appear on the screen
  86  |     await expect(page.locator('text=Enter Account Information')).toBeHidden();
  87  |     // ensure signup page not shown and new user signup message is still visible
  88  |     await expect(page.locator('text=New User Signup!')).toBeVisible();
  89  |   });
  90  | });
  91  | 
  92  | test("Sign In without input account information", async ({ page }) => {
  93  |   const home = new HomePage(page);
  94  |   const signIn = new SignInPage(page);
  95  |   await test.step("Open Website and open login page", async () => {
  96  |     await home.openWebsite();
  97  |     await home.clickLogin();
  98  |   });
  99  | 
  100 |   await test.step(`Input name, email: ${email1} and click signup button`, async () => {
  101 |     await signIn.signIn("Ninura", email1);
  102 |   });
  103 | 
  104 |   await test.step("Click create account button without input account information", async () => {
  105 |     await expect(page.locator("text=Enter Account Information")).toBeVisible();
  106 | 
  107 |     await page.locator("[data-qa='create-account']").click();
  108 |   });
  109 | 
  110 |   await test.step("Verify signup page dont appear", async () => {
  111 |     // ensure that the page is still on the signin/login page
  112 |     await expect(page).toHaveURL('https://automationexercise.com/login');
  113 |     // ensure next page does not appear on the screen
  114 |     await expect(page.locator('text=Enter Account Information')).toBeHidden();
  115 |     // ensure signup page not shown and new user signup message is still visible
  116 |     await expect(page.locator('text=New User Signup!')).toBeVisible();
  117 |   });
  118 | });
  119 | 
  120 | test("Sign In without input name and email", async ({ page }) => {
  121 |   const home = new HomePage(page);
  122 |   const signIn = new SignInPage(page);
  123 |   await test.step("Open Website and open login page", async () => {
  124 |     await home.openWebsite();
  125 |     await home.clickLogin();
  126 |   });
  127 | 
  128 |   await test.step("Click signup button without inputting name and email", async () => {
  129 |     await page.locator("[data-qa='signup-button']").click();
  130 |   });
  131 | 
  132 |   await test.step("Verify signup page dont appear", async () => {
  133 |     // ensure that the page is still on the signin/login page
  134 |     await expect(page).toHaveURL('https://automationexercise.com/login');
  135 |     // ensure next page does not appear on the screen
  136 |     await expect(page.locator('text=Enter Account Information')).toBeHidden();
  137 |     // ensure signup page not shown and new user signup message is still visible
  138 |     await expect(page.locator('text=New User Signup!')).toBeVisible();
  139 |   });
  140 | });
  141 | 
  142 | test("Sign In without input first name", async ({ page }) => {
  143 |   const home = new HomePage(page);
  144 |   const signIn = new SignInPage(page);
  145 |   await test.step("Open Website and open login page", async () => {
  146 |     await home.openWebsite();
  147 |     await home.clickLogin();
  148 |   });
  149 | 
  150 |   await test.step(`Input name, email: ${email2} and click signup button`, async () => {
  151 |     await signIn.signIn("Ninura", email2);
  152 |   });
  153 | 
  154 |   await test.step("Input account information but make first name empty", async () => {
  155 |     await expect(page.locator("text=Enter Account Information")).toBeVisible();
  156 |     await signIn.infoPassword("5465765Qwert/-");
  157 |     await signIn.infoDays("22");
  158 |     await signIn.infoMonth("5");
  159 |     await signIn.infoYear("2005");
  160 |     await signIn.checkboxAccountInfo();
  161 |     await signIn.info(
  162 |       "",
  163 |       "kai",
  164 |       "UCC",
  165 |       "Manggis Street NO. 45",
  166 |       "Papaya street No 90",
  167 |       "one",
  168 |     );
  169 |     await signIn.infoCountry("Singapore");
  170 |     await signIn.info2("Waterway park", "675656", "6534215");
  171 |   });
  172 | 
  173 |   await test.step("Verify signup page dont appear", async () => {
  174 |     // ensure that the page is still on the signin/login page
> 175 |     await expect(page).toHaveURL('https://automationexercise.com/login');
      |                        ^ Error: expect(page).toHaveURL(expected) failed
  176 |     // ensure next page does not appear on the screen
  177 |     await expect(page.locator('text=Enter Account Information')).toBeHidden();
  178 |     // ensure signup page not shown and new user signup message is still visible
  179 |     await expect(page.locator('text=New User Signup!')).toBeVisible();
  180 |   });
  181 | });
  182 | 
```
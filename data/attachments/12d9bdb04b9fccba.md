# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/products.spec.ts >> Checkout without input payment details
- Location: tests/products.spec.ts:105:5

# Error details

```
TimeoutError: locator.click: Timeout 30000ms exceeded.
Call log:
  - waiting for locator('[data-qa=\'pay-button\']')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - link [ref=e8]:
        - /url: /
        - img [ref=e9]
      - list [ref=e12]:
        - listitem [ref=e13]:
          - link [ref=e14]:
            - /url: /
            - generic [ref=e15]: 
            - text: Home
        - listitem [ref=e16]:
          - link [ref=e17]:
            - /url: /products
            - generic [ref=e18]: 
            - text: Products
        - listitem [ref=e19]:
          - link [ref=e20]:
            - /url: /view_cart
            - generic [ref=e21]: 
            - text: Cart
        - listitem [ref=e22]:
          - link [ref=e23]:
            - /url: /logout
            - generic [ref=e24]: 
            - text: Logout
        - listitem [ref=e25]:
          - link [ref=e26]:
            - /url: /delete_account
            - generic [ref=e27]: 
            - text: Delete Account
        - listitem [ref=e28]:
          - link [ref=e29]:
            - /url: /test_cases
            - generic [ref=e30]: 
            - text: Test Cases
        - listitem [ref=e31]:
          - link [ref=e32]:
            - /url: /api_list
            - generic [ref=e33]: 
            - text: API Testing
        - listitem [ref=e34]:
          - link [ref=e35]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=e36]: 
            - text: Video Tutorials
        - listitem [ref=e37]:
          - link [ref=e38]:
            - /url: /contact_us
            - generic [ref=e39]: 
            - text: Contact us
        - listitem [ref=e40]:
          - generic [ref=e41]:
            - generic [ref=e42]: 
            - text: Logged in as ninura
  - generic [ref=e44]:
    - list [ref=e46]:
      - listitem [ref=e47]:
        - link [ref=e48]:
          - /url: /
          - text: Home
      - listitem [ref=e49]: Checkout
    - heading [level=2] [ref=e51]: Address Details
    - generic [ref=e53]:
      - list [ref=e55]:
        - listitem [ref=e56]:
          - heading [level=3] [ref=e57]: Your delivery address
        - listitem [ref=e58]: . ninu raya
        - listitem [ref=e59]: test inc
        - listitem [ref=e60]: jhj
        - listitem [ref=e61]: kjkj
        - listitem [ref=e62]: jj kjjk 878778
        - listitem [ref=e63]: India
        - listitem [ref=e64]: "898989"
      - list [ref=e66]:
        - listitem [ref=e67]:
          - heading [level=3] [ref=e68]: Your billing address
        - listitem [ref=e69]: . ninu raya
        - listitem [ref=e70]: test inc
        - listitem [ref=e71]: jhj
        - listitem [ref=e72]: kjkj
        - listitem [ref=e73]: jj kjjk 878778
        - listitem [ref=e74]: India
        - listitem [ref=e75]: "898989"
    - heading [level=2] [ref=e77]: Review Your Order
    - table [ref=e79]:
      - rowgroup [ref=e80]:
        - row [ref=e81]:
          - cell [ref=e82]: Item
          - cell [ref=e83]: Description
          - cell [ref=e84]: Price
          - cell [ref=e85]: Quantity
          - cell [ref=e86]: Total
          - cell [ref=e87]
      - rowgroup [ref=e88]:
        - row [ref=e89]:
          - cell [ref=e90]:
            - link [ref=e91]:
              - /url: ""
              - img [ref=e92]
          - cell [ref=e93]:
            - heading [level=4] [ref=e94]:
              - link [ref=e95]:
                - /url: /product_details/1
                - text: Blue Top
            - paragraph [ref=e96]: Women > Tops
          - cell [ref=e97]:
            - paragraph [ref=e98]: Rs. 500
          - cell [ref=e99]:
            - button [ref=e100] [cursor=pointer]: "1"
          - cell [ref=e101]:
            - paragraph [ref=e102]: Rs. 500
        - row [ref=e103]:
          - cell [ref=e104]
          - cell [ref=e105]
          - cell [ref=e106]:
            - heading [level=4] [ref=e107]: Total Amount
          - cell [ref=e108]:
            - paragraph [ref=e109]: Rs. 500
    - generic [ref=e110]:
      - generic [ref=e111]: If you would like to add a comment about your order, please write it in the field below.
      - textbox [ref=e112]: dont sent to wrong address
    - link [ref=e114] [cursor=pointer]:
      - /url: /payment
      - text: Place Order
  - insertion [ref=e116]:
    - generic [ref=e119]:
      - heading [level=2] [ref=e121]: Discover more
      - link [ref=e122] [cursor=pointer]:
        - generic [ref=e123]: API testing tools
        - img [ref=e125]
      - link [ref=e127] [cursor=pointer]:
        - generic [ref=e128]: API testing course
        - img [ref=e130]
      - link [ref=e132] [cursor=pointer]:
        - generic [ref=e133]: Test case management
        - img [ref=e135]
  - contentinfo [ref=e137]:
    - generic [ref=e142]:
      - heading [level=2] [ref=e143]: Subscription
      - generic [ref=e144]:
        - textbox [ref=e145]:
          - /placeholder: Your email address
        - button [ref=e146] [cursor=pointer]:
          - generic [ref=e147]: 
        - paragraph [ref=e148]: Get the most recent updates from our site and be updated your self...
    - paragraph [ref=e152]:
      - text: Copyright © 2021 All rights reserved
      - link [ref=e153] [cursor=pointer]:
        - img [ref=e155]
        - text: File a Trademark
  - link [ref=e157]:
    - /url: "#top"
    - generic [ref=e158]: 
```

# Test source

```ts
  1  | import { Page } from "@playwright/test";
  2  | 
  3  | export class ProductsPage {
  4  |   constructor(private page: Page) {}
  5  |   async search(keyword: string) {
  6  |     await this.page.locator("#search_product").fill(keyword);
  7  |     await this.page.locator("#submit_search").click();
  8  |   }
  9  | 
  10 |   async searchProduct() {
  11 |     await this.page.locator("a[href='/products']").click();
  12 |   }
  13 | 
  14 |   async addToCart() {
  15 |     await this.page.locator("[class='btn btn-default cart']").click();
  16 |   }
  17 |   async viewcart() {
  18 |     await this.page.locator("#cartModal a[href='/view_cart']").click();
  19 |   }
  20 | 
  21 |   async btnProceedToCheckout() {
  22 |     await this.page.locator("[class='btn btn-default check_out']").click();
  23 |   }
  24 | 
  25 |   async orderMessage(message: string) {
  26 |     await this.page.locator("[name='message']").fill(message);
  27 |   }
  28 |   async placeOrder() {
  29 |     await this.page.locator("[href='/payment']").click();
  30 |   }
  31 | 
  32 |   async checkoutProduct(
  33 |     nameOnCard: string,
  34 |     cardNumber: string,
  35 |     cvc: string,
  36 |     expirationMonth: string,
  37 |     expirationYear: string,
  38 |   ) {
  39 |     //Payment Page
  40 |     await this.page.locator("[data-qa='name-on-card']").fill(nameOnCard);
  41 |     await this.page.locator("[data-qa='card-number']").fill(cardNumber);
  42 |     await this.page.locator("[data-qa='cvc']").fill(cvc);
  43 |     await this.page.locator("[data-qa='expiry-month']").fill(expirationMonth);
  44 |     await this.page.locator("[data-qa='expiry-year']").fill(expirationYear);
  45 |   }
  46 | 
  47 |   async paybutton() {
> 48 |     await this.page.locator("[data-qa='pay-button']").click();
     |                                                       ^ TimeoutError: locator.click: Timeout 30000ms exceeded.
  49 |   }
  50 | }
  51 | 
```
// Custom commands for the Sauce Demo storefront.
// Public demo credentials documented at https://www.saucedemo.com
const DEMO_PASSWORD = "secret_sauce";

Cypress.Commands.add("login", (username = "standard_user", password = DEMO_PASSWORD) => {
  cy.visit("/");
  cy.get('[data-test="username"]').clear().type(username);
  cy.get('[data-test="password"]').clear().type(password, { log: false });
  cy.get('[data-test="login-button"]').click();
});

Cypress.Commands.add("addToCart", (productSlug) => {
  cy.get('[data-test="add-to-cart-' + productSlug + '"]').click();
});

Cypress.Commands.add("cartCount", () => {
  return cy.get("body").then(($body) => {
    const badge = $body.find(".shopping_cart_badge");
    return badge.length ? Number(badge.text()) : 0;
  });
});

Cypress.Commands.add("parsePrice", { prevSubject: "element" }, (subject) => {
  return Number(subject.text().replace(/[^0-9.]/g, ""));
});

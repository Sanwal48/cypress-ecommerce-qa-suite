/// <reference types="cypress" />

describe("Storefront authentication", () => {
  it("logs in a standard user and lands on the inventory page", () => {
    cy.login();
    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("have.text", "Products");
    cy.get(".inventory_item").should("have.length", 6);
  });

  it("blocks a locked-out user with a clear error", () => {
    cy.login("locked_out_user");
    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Sorry, this user has been locked out");
    cy.url().should("not.include", "/inventory.html");
  });

  it("rejects invalid credentials", () => {
    cy.login("standard_user", "wrong_password");
    cy.get('[data-test="error"]').should(
      "contain.text",
      "Username and password do not match any user in this service"
    );
  });
});

describe("Catalog and cart", () => {
  beforeEach(() => {
    cy.login();
    cy.url().should("include", "/inventory.html");
  });

  it("sorts products by price from low to high", () => {
    cy.get('[data-test="product-sort-container"]').select("lohi");
    cy.get(".inventory_item_price").then(($prices) => {
      const prices = [...$prices].map((el) => Number(el.innerText.replace("$", "")));
      const sorted = [...prices].sort((a, b) => a - b);
      expect(prices).to.deep.equal(sorted);
    });
  });

  it("adds and removes items and keeps the cart badge in sync", () => {
    cy.cartCount().should("eq", 0);
    cy.addToCart("sauce-labs-backpack");
    cy.addToCart("sauce-labs-bike-light");
    cy.cartCount().should("eq", 2);

    cy.get('[data-test="remove-sauce-labs-bike-light"]').click();
    cy.cartCount().should("eq", 1);

    cy.get(".shopping_cart_link").click();
    cy.get(".cart_item").should("have.length", 1);
    cy.get(".inventory_item_name").should("have.text", "Sauce Labs Backpack");
  });
});

describe("Checkout", () => {
  beforeEach(() => {
    cy.login();
    cy.addToCart("sauce-labs-backpack");
    cy.addToCart("sauce-labs-bolt-t-shirt");
    cy.get(".shopping_cart_link").click();
    cy.get('[data-test="checkout"]').click();
  });

  it("validates required customer information", () => {
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="error"]').should("contain.text", "First Name is required");

    cy.get('[data-test="firstName"]').type("Sanwal");
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="error"]').should("contain.text", "Last Name is required");
  });

  it("calculates the order total correctly and completes the purchase", () => {
    cy.get('[data-test="firstName"]').type("Sanwal");
    cy.get('[data-test="lastName"]').type("Farooq");
    cy.get('[data-test="postalCode"]').type("54000");
    cy.get('[data-test="continue"]').click();
    cy.url().should("include", "/checkout-step-two.html");

    cy.get(".inventory_item_price").then(($prices) => {
      const itemsTotal = [...$prices]
        .map((el) => Number(el.innerText.replace("$", "")))
        .reduce((sum, price) => sum + price, 0);

      cy.get(".summary_subtotal_label").parsePrice().then((subtotal) => {
        expect(subtotal).to.be.closeTo(itemsTotal, 0.001);

        cy.get(".summary_tax_label").parsePrice().then((tax) => {
          cy.get(".summary_total_label").parsePrice().then((total) => {
            expect(total).to.be.closeTo(subtotal + tax, 0.001);
          });
        });
      });
    });

    cy.get('[data-test="finish"]').click();
    cy.get(".complete-header").should("have.text", "Thank you for your order!");
    cy.cartCount().should("eq", 0);
  });
});

describe("Responsive layouts", () => {
  const viewports = [
    { name: "mobile", width: 375, height: 667 },
    { name: "tablet", width: 768, height: 1024 },
  ];

  viewports.forEach(({ name, width, height }) => {
    it("renders the inventory and cart on " + name + " (" + width + "x" + height + ")", () => {
      cy.viewport(width, height);
      cy.login();
      cy.get(".inventory_item").should("have.length", 6).and("be.visible");
      cy.addToCart("sauce-labs-backpack");
      cy.get(".shopping_cart_link").should("be.visible").click();
      cy.get(".cart_item").should("have.length", 1);

      cy.document().then((doc) => {
        const overflow = doc.documentElement.scrollWidth - doc.documentElement.clientWidth;
        expect(overflow, "no horizontal overflow").to.be.lte(1);
      });
    });
  });
});

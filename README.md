# Cypress E-Commerce QA Suite

![CI](https://github.com/Sanwal48/cypress-ecommerce-qa-suite/actions/workflows/ci.yml/badge.svg)
![Cypress](https://img.shields.io/badge/Cypress-13-17202C?logo=cypress&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green)

End-to-end QA automation for a storefront checkout journey — login, product sorting, cart management, checkout validation, order totals, and responsive layouts — built with **Cypress** against the public demo store [Sauce Demo](https://www.saucedemo.com).

## What is covered

| Area | Scenarios |
| --- | --- |
| Authentication | Valid login, locked-out user, invalid credentials |
| Catalog | Sort products by price (low to high) and verify ordering |
| Cart | Add / remove items, cart badge count |
| Checkout | Required-field validation, order summary math (subtotal + tax = total), successful order |
| Responsive | Mobile (375x667) and tablet (768x1024) layouts keep inventory and cart usable, with no horizontal overflow |

## Architecture

```
cypress-ecommerce-qa-suite/
├── cypress.config.js              # baseUrl, retries, viewport, video settings
├── cypress/
│   ├── e2e/storefront.cy.js       # login, catalog, cart, checkout, responsive specs
│   └── support/
│       ├── commands.js            # custom commands: cy.login(), cy.addToCart(), cy.cartCount()
│       └── e2e.js                 # loads custom commands
├── package.json
└── .github/workflows/ci.yml       # runs the suite headlessly on every push / PR
```

Custom commands keep specs readable and selectors centralised through `data-test` attributes, which makes the suite resilient to styling changes.

## Getting started

```bash
npm install
npm test            # headless run in Chrome
npm run test:headed # open the Cypress runner
npm run test:mobile # run with a mobile viewport
```

The demo credentials (`standard_user` / `secret_sauce`) are the publicly documented Sauce Demo test accounts.

## CI

GitHub Actions runs the suite on every push and pull request using the official `cypress-io/github-action`, and uploads screenshots if a test fails.

## Author

**Sanwal Farooq** — Lead SQA Engineer (Manual & Automation, AI-Powered QA)

- Portfolio: [sanwal48.github.io/qa-portfolio](https://sanwal48.github.io/qa-portfolio/)
- LinkedIn: [linkedin.com/in/sanwalfarooq](https://www.linkedin.com/in/sanwalfarooq/)
- GitHub: [github.com/Sanwal48](https://github.com/Sanwal48)

> Portfolio demo project built with public demo targets only. No company or client data is included.

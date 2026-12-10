# CloudBerry Store Test Plan — Brook Hassel
Seed: tests/seed.spec.ts
Fresh browser context per test. Do not submit a real order.
## Storefront
Verify home page title and primary navigation.
## Account
Open returning-customer login, submit synthetic invalid credentials, assert explicit rejection and login URL.
## Cart and checkout
1. Add MacBook; verify cart and navigate to checkout.
2. Select guest checkout, enter synthetic details, verify saved status and cart totals; inspect payment options and confirm order remains disabled when no options exist.
3. Submit empty form, assert name/email validation and disabled confirmation; correct fields and verify saved status.
4. Submit malformed email and postcode; assert email rejection and disabled confirmation.
## Further exploratory coverage
Category, search, required options, wishlist, cart quantity/removal, registration/contact validation, currency, responsive layouts and session resilience. These are planned, not claimed automated.

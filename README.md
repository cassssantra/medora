# Medora pharmacy storefront

Medora is a working name for this client demo. The storefront is a static app that runs in a browser. All fonts, artwork and code are included.

## Run the demo

Extract the ZIP and open **dist/index.html** in Chrome or Edge. No install or build step is needed. To run with a local web server, open PowerShell in the Medora folder and run `py -m http.server 8080 --bind 127.0.0.1 --directory dist`. Visit [localhost](http://127.0.0.1:8080). To host this demo elsewhere, deploy just the contents of the dist folder.

## Two-minute walkthrough

1. Pick a delivery location. Greater Noida is the default.
2. Search for Cetaphil and add the cleanser to the cart. Search for Dolo and add the tablet strip.
3. Open Cart and choose Apply coupon. Select FIRST20. The sample subtotal of ₹903 qualifies for free delivery, and the coupon reduces the total to ₹753.
4. Select Upload prescription and choose **Use a sample prescription**. Return to the cart, then review the sample checkout.
5. Explore Lab Tests and choose a time slot. Open Account to find your demo history and saved items.
6. Before the next presentation, open Account, then Privacy & demo data, then Clear demo data.

## Customize the storefront

- **dist/index.html** contains the header, footer, navigation and page metadata.
- **dist/catalog.js** contains the product catalogue, lab tests, city list, promotions and coupons. Array positions link products and categories to their numbered images. Keep the numbering consistent when editing.
- **dist/app.js** handles browsing, saved items, cart pricing, prescription simulation, bookings and demo history. Check the delivery threshold and related text together when changing terms.
- **dist/style.css** contains theme colors, typography and responsive layouts. **dist/assets/mark.svg** is the editable logo.
- **dist/icons.js** contains the interface icons. DM Sans and its license are in dist/assets.
- Run `node check.cjs` from this directory for the included catalogue and checkout logic checks. Node is optional for viewing the site.

## Scope

Use sample data only. Cart contents, favorites, PIN code and demo history are saved locally in the browser. A selected file stays in the tab's memory until removal, refresh or completion. The built-in sample attachment is a placeholder. No patient information, file, order, test booking or payment is transmitted. The sample products, generated package images, prices and prescription flags are for demonstration.

Before a customer launch, replace the example catalogue, terms and branding with client-approved material. Connect a backend for accounts, inventory, delivery coverage, orders, lab availability, payments and pharmacist review. Plan access controls, secure document handling and retention with the client before processing patient data.

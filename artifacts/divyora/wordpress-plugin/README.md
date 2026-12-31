# DIVYORA WooCommerce backend setup

This plugin provides the DIVYORA manual UPI gateway and COD handling fee. It is intended for the WooCommerce store at `https://shop.divyora.in`, while the React storefront runs at `https://divyora.in`.

## What it does

- Adds a WooCommerce payment method named **Pay by UPI**.
- Uses the previously supplied UPI ID `8420446661@pthdfc` by default. The store owner can change it in WooCommerce payment settings.
- Places UPI orders **On hold** until the payment is checked manually. It does not claim or attempt automatic UPI verification.
- Adds a COD handling fee of **₹10 per product quantity** to Cash on Delivery orders.
- Allows the Store API requests from `https://divyora.in` and `https://www.divyora.in`, with cart cookies and Store API nonce headers.

## Required hosting setup

1. Create/confirm the WordPress installation at `shop.divyora.in` (not the React website root).
2. Install and activate WooCommerce.
3. In WordPress Admin, open **Plugins → Add New Plugin → Upload Plugin**, upload `divyora-commerce-bridge.zip`, then activate it.
4. Open **WooCommerce → Settings → Payments**. Enable **DIVYORA UPI** and confirm the UPI ID. Enable **Cash on Delivery** too.
5. In WooCommerce settings, configure India as the store country, INR as currency, shipping zones/rates, taxes (as applicable), and order emails.
6. Add actual sellable products in **Products → Add New**. Enter real product names, SKU, price, photos, stock quantity and publish them. The React shop reads published WooCommerce products; the homepage editorial mock-ups are not purchasable products.
7. Test with a low-value test product: add to cart, change quantity, place one UPI order (it should be On hold), then one COD order (the COD fee should be ₹10 multiplied by total item quantity). Verify both orders in WooCommerce → Orders.

## API endpoint

The frontend uses WooCommerce Store API:
`https://shop.divyora.in/wp-json/wc/store/v1`

The browser needs to be able to reach this endpoint over HTTPS. If the endpoint is not installed/reachable, or WordPress is on another subdomain, update `VITE_WC_STORE_API_URL` for the frontend build and update the allowed origins in this plugin.

## Important

- Do not upload this plugin into the existing React `public_html` root. Install it inside the WordPress dashboard of the WooCommerce store.
- Do not delete or overwrite the existing DIVYORA `db.php` file.
- This plugin does not create the WordPress site, WooCommerce database, shipping rates, products, tax configuration, or a payment gateway account. Those must exist in the WooCommerce admin.
- UPI is manual. Verify the credit in the merchant's bank/UPI account before changing an order from On hold to Processing.

DIVYORA Commerce Checkout
==========================

Requirements
- WordPress on the shop subdomain (recommended: https://shop.divyora.in)
- WooCommerce installed and activated
- HTTPS active on both shop.divyora.in and divyora.in

Install
1. Zip the divyora-commerce folder.
2. In WordPress Admin > Plugins > Add New > Upload Plugin, upload the ZIP and activate it.
3. In WooCommerce > Settings > Payments, enable Direct bank transfer (BACS) and Cash on delivery.
4. In Direct bank transfer settings, set the description to explain manual UPI payment. The plugin appends the DIVYORA UPI ID and verification instructions.
5. Keep BACS orders on hold for manual verification. Never auto-mark a manual UPI order as paid.
6. Configure COD availability and delivery regions in WooCommerce.

COD fee
- The plugin adds ₹10 for each unit in the order only when COD is selected.
- Check the order total on a test order before accepting live orders.

UPI
- UPI ID configured: 8420446661@pthdfc
- This is manual UPI collection. The customer must pay and the team must verify the payment reference in the merchant/bank app before changing the WooCommerce order to Processing/Completed.
- Do not ask customers to share UPI PIN, OTP, or banking passwords.

Frontend
- Set VITE_WC_STORE_API_URL to https://shop.divyora.in/wp-json/wc/store/v1 in the DIVYORA build environment.
- The frontend uses WooCommerce Store API session cookies and nonce headers.
- Add real products, prices, images, stock quantities, shipping zones, taxes, and policies in WooCommerce before launch.
- Do not treat the sample marketing product tiles on the homepage as inventory; only published WooCommerce products are purchasable.

Security
- Do not put WooCommerce REST API consumer secrets or WordPress admin credentials in frontend code.
- Test checkout with a low-value test product and verify both UPI (BACS/on-hold) and COD order totals before launch.

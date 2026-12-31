<?php
/**
 * Plugin Name: DIVYORA Commerce Checkout
 * Description: Adds DIVYORA manual UPI checkout instructions and a ₹10-per-unit COD handling fee.
 * Version: 1.0.0
 * Requires Plugins: woocommerce
 * Author: DIVYORA
 */
if ( ! defined( 'ABSPATH' ) ) exit;

add_filter( 'woocommerce_gateway_description', function( $description, $gateway_id ) {
    if ( 'bacs' !== $gateway_id ) return $description;
    $upi = '8420446661@pthdfc';
    $instructions = '<p><strong>DIVYORA UPI payment</strong><br>UPI ID: <strong>' . esc_html( $upi ) . '</strong><br>Complete the UPI transfer after placing your order. Use your order number as the payment note. Orders remain on hold until payment is manually verified.</p>';
    return $description . $instructions;
}, 20, 2 );

add_action( 'woocommerce_thankyou_bacs', function( $order_id ) {
    $order = wc_get_order( $order_id );
    if ( ! $order ) return;
    echo '<section class="divyora-upi-instructions"><h2>Complete your UPI payment</h2><p>UPI ID: <strong>8420446661@pthdfc</strong></p><p>Transfer the exact order total and include order #' . esc_html( $order->get_order_number() ) . ' in the payment note. Your order will be processed after payment verification.</p></section>';
} );

function divyora_add_cod_order_fee( $order, $payment_method ) {
    if ( ! $order instanceof WC_Order || 'cod' !== $payment_method ) return;
    foreach ( $order->get_items( 'fee' ) as $fee ) {
        if ( 'COD handling fee' === $fee->get_name() ) return;
    }
    $quantity = 0;
    foreach ( $order->get_items( 'line_item' ) as $item ) {
        $quantity += (int) $item->get_quantity();
    }
    if ( $quantity < 1 ) return;
    $fee = new WC_Order_Item_Fee();
    $fee->set_name( 'COD handling fee' );
    $fee->set_amount( 10 * $quantity );
    $fee->set_total( 10 * $quantity );
    $fee->set_tax_status( 'none' );
    $order->add_item( $fee );
    $order->calculate_totals( false );
}
add_action( 'woocommerce_store_api_checkout_update_order_from_request', function( $order, $request ) {
    $payment_method = $request->get_param( 'payment_method' );
    divyora_add_cod_order_fee( $order, $payment_method );
}, 20, 2 );
add_action( 'woocommerce_checkout_create_order', function( $order, $data ) {
    divyora_add_cod_order_fee( $order, isset( $data['payment_method'] ) ? $data['payment_method'] : '' );
}, 20, 2 );

// Permit the DIVYORA storefront to call the WooCommerce Store API on the shop subdomain.
add_action( 'rest_api_init', function() {
    add_filter( 'rest_pre_serve_request', function( $served, $result, $request, $server ) {
        if ( strpos( $request->get_route(), '/wc/store/' ) !== 0 ) return $served;
        $origin = get_http_origin();
        if ( 'https://divyora.in' === $origin || 'https://www.divyora.in' === $origin ) {
            header( 'Access-Control-Allow-Origin: ' . esc_url_raw( $origin ) );
            header( 'Access-Control-Allow-Credentials: true' );
            header( 'Access-Control-Allow-Headers: Authorization, Content-Type, Nonce, X-WC-Store-API-Nonce, Cart-Token' );
            header( 'Access-Control-Allow-Methods: GET, POST, OPTIONS' );
            header( 'Access-Control-Expose-Headers: Nonce, Cart-Token' );
            header( 'Vary: Origin', false );
        }
        return $served;
    }, 10, 4 );
} );

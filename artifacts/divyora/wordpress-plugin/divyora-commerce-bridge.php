<?php
/**
 * Plugin Name: DIVYORA Commerce Bridge
 * Description: Manual UPI gateway and per-item Cash on Delivery fee for the DIVYORA WooCommerce storefront.
 * Version: 1.0.0
 * Author: DIVYORA
 * Requires Plugins: woocommerce
 * Text Domain: divyora-commerce-bridge
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_filter( 'rest_allowed_cors_origins', function ( $origins ) {
	$origins[] = 'https://divyora.in';
	$origins[] = 'https://www.divyora.in';
	return array_values( array_unique( $origins ) );
} );

add_filter( 'rest_allowed_cors_headers', function ( $headers ) {
	$headers[] = 'Nonce';
	$headers[] = 'X-WC-Store-API-Nonce';
	return array_values( array_unique( $headers ) );
} );

add_filter( 'rest_pre_serve_request', function ( $served, $result, $request, $server ) {
	$route = $request->get_route();
	if ( strpos( $route, '/wc/store/v1/' ) !== 0 ) {
		return $served;
	}
	$origin = isset( $_SERVER['HTTP_ORIGIN'] ) ? esc_url_raw( wp_unslash( $_SERVER['HTTP_ORIGIN'] ) ) : '';
	$allowed = array( 'https://divyora.in', 'https://www.divyora.in' );
	if ( in_array( $origin, $allowed, true ) ) {
		header( 'Access-Control-Allow-Origin: ' . $origin );
		header( 'Vary: Origin', false );
		header( 'Access-Control-Allow-Credentials: true' );
		header( 'Access-Control-Allow-Methods: GET, POST, OPTIONS' );
		header( 'Access-Control-Expose-Headers: Nonce, X-WC-Store-API-Nonce, Cart-Token, X-WC-Store-API-Nonce' );
	}
	return $served;
}, 10, 4 );

add_action( 'plugins_loaded', function () {
	if ( ! class_exists( 'WooCommerce' ) || ! class_exists( 'WC_Payment_Gateway' ) ) {
		return;
	}

	class WC_Gateway_Divyora_UPI extends WC_Payment_Gateway {
		public $upi_id;

		public function __construct() {
			$this->id                 = 'divyora_upi';
			$this->method_title       = 'DIVYORA UPI';
			$this->method_description = 'Manual UPI payments. Orders remain on hold until the payment is verified.';
			$this->has_fields         = true;
			$this->supports           = array( 'products' );
			$this->init_form_fields();
			$this->init_settings();
			$this->title       = $this->get_option( 'title', 'Pay by UPI' );
			$this->description = $this->get_option( 'description', 'Pay using any UPI app. Your order will be confirmed after manual payment verification.' );
			$this->upi_id      = sanitize_text_field( $this->get_option( 'upi_id', '8420446661@pthdfc' ) );
			add_action( 'woocommerce_update_options_payment_gateways_' . $this->id, array( $this, 'process_admin_options' ) );
			add_action( 'woocommerce_thankyou_' . $this->id, array( $this, 'thankyou_page' ) );
			add_action( 'woocommerce_email_before_order_table', array( $this, 'email_instructions' ), 10, 4 );
		}

		public function init_form_fields() {
			$this->form_fields = array(
				'enabled' => array(
					'title'   => 'Enable/Disable',
					'type'    => 'checkbox',
					'label'   => 'Enable DIVYORA UPI payments',
					'default' => 'yes',
				),
				'title' => array(
					'title'   => 'Title',
					'type'    => 'text',
					'default' => 'Pay by UPI',
				),
				'description' => array(
					'title'   => 'Customer instructions',
					'type'    => 'textarea',
					'default' => 'Pay using any UPI app. Your order will remain on hold until DIVYORA verifies the payment.',
				),
				'upi_id' => array(
					'title'       => 'UPI ID',
					'type'        => 'text',
					'description' => 'The UPI ID shown to customers at checkout.',
					'default'     => '8420446661@pthdfc',
				),
				'cod_fee_per_item' => array(
					'title'             => 'COD fee per item (INR)',
					'type'              => 'number',
					'description'       => 'Added once for each product quantity on Cash on Delivery orders.',
					'default'           => '10',
					'custom_attributes' => array( 'min' => '0', 'step' => '1' ),
				),
			);
		}

		public function payment_fields() {
			if ( $this->description ) {
				echo wpautop( wp_kses_post( $this->description ) );
			}
			echo '<p><strong>UPI ID:</strong> <code>' . esc_html( $this->upi_id ) . '</code></p>';
			echo '<p class="form-row">After payment, keep your UPI transaction reference. DIVYORA will verify it before dispatch.</p>';
		}

		public function process_payment( $order_id ) {
			$order = wc_get_order( $order_id );
			if ( ! $order ) {
				return array( 'result' => 'failure' );
			}
			$order->update_status( 'on-hold', 'Awaiting manual UPI payment verification.' );
			$order->add_order_note( 'Manual UPI payment selected. Verify payment to ' . $this->upi_id . ' before processing this order.' );
			wc_reduce_stock_levels( $order_id );
			if ( WC()->cart ) {
				WC()->cart->empty_cart();
			}
			return array(
				'result'   => 'success',
				'redirect' => $this->get_return_url( $order ),
			);
		}

		public function thankyou_page() {
			echo '<section class="woocommerce-order-details"><h2>DIVYORA UPI payment</h2><p>Send payment to <strong>' . esc_html( $this->upi_id ) . '</strong>. Your order will be dispatched after the payment is verified.</p></section>';
		}

		public function email_instructions( $order, $sent_to_admin, $plain_text, $email ) {
			if ( $sent_to_admin || ! $order instanceof WC_Order || $order->get_payment_method() !== $this->id ) {
				return;
			}
			echo '<p><strong>DIVYORA UPI ID:</strong> ' . esc_html( $this->upi_id ) . '<br>Keep your UPI transaction reference and share it with DIVYORA for payment verification.</p>';
		}
	}

	add_filter( 'woocommerce_payment_gateways', function ( $gateways ) {
		$gateways[] = 'WC_Gateway_Divyora_UPI';
		return $gateways;
	} );
}, 11 );

add_action( 'woocommerce_cart_calculate_fees', function ( $cart ) {
	if ( is_admin() && ! wp_doing_ajax() ) {
		return;
	}
	if ( ! function_exists( 'WC' ) || ! WC()->session || ! $cart || $cart->is_empty() ) {
		return;
	}
	if ( 'cod' !== WC()->session->get( 'chosen_payment_method' ) ) {
		return;
	}
	$settings = get_option( 'woocommerce_divyora_upi_settings', array() );
	$fee_each = isset( $settings['cod_fee_per_item'] ) ? max( 0, (float) $settings['cod_fee_per_item'] ) : 10;
	$quantity = 0;
	foreach ( $cart->get_cart() as $item ) {
		$quantity += isset( $item['quantity'] ) ? max( 0, (int) $item['quantity'] ) : 0;
	}
	if ( $quantity > 0 && $fee_each > 0 ) {
		$cart->add_fee( __( 'Cash on Delivery handling', 'divyora-commerce-bridge' ), $fee_each * $quantity, false );
	}
}, 20 );

/**
 * Safety net for the WooCommerce Store API checkout: ensure the COD fee is
 * present on the saved order even if a cart session did not recalculate it.
 */
add_action( 'woocommerce_store_api_checkout_update_order_from_request', function ( $order, $request ) {
	if ( ! $order instanceof WC_Order || 'cod' !== $order->get_payment_method() ) {
		return;
	}
	foreach ( $order->get_items( 'fee' ) as $existing_fee ) {
		if ( 'Cash on Delivery handling' === $existing_fee->get_name() ) {
			return;
		}
	}
	$settings = get_option( 'woocommerce_divyora_upi_settings', array() );
	$fee_each = isset( $settings['cod_fee_per_item'] ) ? max( 0, (float) $settings['cod_fee_per_item'] ) : 10;
	$quantity = 0;
	foreach ( $order->get_items( 'line_item' ) as $line_item ) {
		$quantity += max( 0, (int) $line_item->get_quantity() );
	}
	$fee_total = $fee_each * $quantity;
	if ( $fee_total > 0 ) {
		$fee_item = new WC_Order_Item_Fee();
		$fee_item->set_name( 'Cash on Delivery handling' );
		$fee_item->set_amount( $fee_total );
		$fee_item->set_total( $fee_total );
		$fee_item->set_tax_status( 'none' );
		$order->add_item( $fee_item );
		$order->calculate_totals( false );
		$order->save();
	}
}, 10, 2 );


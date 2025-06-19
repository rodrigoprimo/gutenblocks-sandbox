<?php
/**
 * Site Wizard Main Class
 *
 * Handles the main functionality of the GDI Site Wizard plugin.
 *
 * @since 1.0.0
 * @package GDI
 */

defined( 'ABSPATH' ) || die;

if ( ! class_exists( 'GDI_Site_Wizard' ) ) {

	/**
	 * GDI Site Wizard Base Class.
	 *
	 * Implements the Singleton pattern to ensure only one instance of the class is created.
	 *
	 * @since 1.0.0
	 */
	class GDI_Site_Wizard {

		/**
		 * Holds the instance of the class.
		 *
		 * @var GDI_Site_Wizard|null Instance of GDI_Site_Wizard class.
		 */
		private static $instance = null;

		/**
		 * Returns the singleton instance of the class.
		 *
		 * This ensures that only one instance of the class is ever created.
		 *
		 * @since 1.0.0
		 * @return GDI_Site_Wizard The singleton instance of GDI_Site_Wizard.
		 */
		public static function get_instance() {

			if ( is_null( self::$instance ) ) {
				self::$instance = new self();
			}

			return self::$instance;
		}

		/**
		 * Private constructor to prevent external instantiation.
		 *
		 * Initializes the plugin components and hooks.
		 *
		 * @since 1.0.0
		 */
		private function __construct() {
			$this->initialize_plugin();
		}

		/**
		 * Initializes the plugin by loading components and registering hooks.
		 *
		 * @since 1.0.0
		 */
		private function initialize_plugin() {
			$this->load_main_components();

			// Hook into wp_head to add custom header scripts.
			add_action( 'wp_head', array( $this, 'gdi_wizard_add_header_script' ) );

			// Hook into wp_footer to add custom footer scripts.
			add_action( 'wp_footer', array( $this, 'gdi_wizard_add_footer_script' ) );

			add_filter( 'body_class', array( $this, 'gdi_add_button_style_class' ) );

			
		}

		/**
		 * Loads the main components required for the plugin functionality.
		 *
		 * Includes and loads admin settings, ACF settings, post types, and taxonomies.
		 *
		 * @since 1.0.0
		 */
		private function load_main_components() {
			// Load Admin class if file exists.
			if ( file_exists( GDI_PATH . 'includes/class-gdi-admin.php' ) ) {
				require_once GDI_PATH . 'includes/class-gdi-admin.php';
				$gdi_admin = new GDI_Admin();
				$gdi_admin->load();
			}

			// Load ACF settings class if file exists.
			if ( file_exists( GDI_PATH . 'includes/class-gdi-acf-settings.php' ) ) {
				require_once GDI_PATH . 'includes/class-gdi-acf-settings.php';
				$gdi_acf_settings = new GDI_ACF_Settings();
				$gdi_acf_settings->load();
			}

			// Load post types registration class if file exists.
			if ( file_exists( GDI_PATH . 'includes/class-gdi-register-post-types.php' ) ) {
				require_once GDI_PATH . 'includes/class-gdi-register-post-types.php';
				$gdi_register_post_types = new GDI_Register_Post_Types();
				$gdi_register_post_types->load();
			}

			// Load taxonomies registration class if file exists.
			if ( file_exists( GDI_PATH . 'includes/class-gdi-register-taxonomies.php' ) ) {
				require_once GDI_PATH . 'includes/class-gdi-register-taxonomies.php';
				$gdi_register_taxonomies = new GDI_Register_Taxonomies();
				$gdi_register_taxonomies->load();
			}
		}

		/**
		 * Outputs the custom script in the <head> section of the site.
		 *
		 * Retrieves the script content from an ACF options field and sanitizes it before output.
		 *
		 * @since 1.0.0
		 */
		public function gdi_wizard_add_header_script() {
			$scripts_in_header = get_field( 'gdi_scripts_in_header', 'option' );

			// Ensure the script exists and is sanitized properly before output.
			if ( ! empty( $scripts_in_header ) ) {
				$allowed_tags = $this->gdi_get_allowed_html_with_script();
				echo wp_kses( wp_unslash( $scripts_in_header ), $allowed_tags ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
			}
		}

		/**
		 * Outputs the custom script in the <footer> section of the site.
		 *
		 * Retrieves the script content from an ACF options field and sanitizes it before output.
		 *
		 * @since 1.0.0
		 */
		public function gdi_wizard_add_footer_script() {
			$scripts_in_footer = get_field( 'gdi_scripts_in_footer', 'option' );

			// Ensure the script exists and is sanitized properly before output.
			if ( ! empty( $scripts_in_footer ) ) {
				$allowed_tags = $this->gdi_get_allowed_html_with_script();
				echo wp_kses( wp_unslash( $scripts_in_footer ), $allowed_tags ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
			}
		}

		/**
		 * Get allowed HTML tags including the script tag.
		 *
		 * This function returns an array of allowed HTML tags for output, 
		 * including the script tag with its relevant attributes such as 'src', 'type', and 'async'.
		 *
		 * @since 1.0.0
		 * 
		 * @return array Array of allowed HTML tags, including script.
		 */

		public function gdi_get_allowed_html_with_script() {
			$allowed_html = wp_kses_allowed_html( 'post' );
			$script_tag   = array(
				'iframe'   => array(
					'src'             => true,
					'type'            => true,
					'async'           => true,
					'width'           => true,
					'height'          => true,
					'data-src'        => true,
					'loading'         => true,
					'class'           => true,
					'style'           => array(
						'width'    => true,
						'height'   => true,
						'position' => true,
					),
					'allowfullscreen' => true,
					'frameborder'     => true,
					'referrerpolicy'  => true,
				),
				'script'   => array(
					'src'   => true,
					'type'  => true,
					'async' => true,
					'id'    => true,
				),
				'noscript' => array(
					'src'   => true,
					'type'  => true,
					'async' => true,
				),
				'svg'      => array(
					'xmlns'       => true,
					'fill'        => true,
					'viewbox'     => true,
					'role'        => true,
					'aria-hidden' => true,
					'focusable'   => true,
					'height'      => true,
					'width'       => true,
					'class'       => true,
					'id'          => true,
				),
				'path'     => array(
					'd'               => true,
					'fill'            => true,
					'id'              => true,
					'data-name'       => true,
					'd'               => true,
					'stroke'          => true,
					'stroke-linecap'  => true,
					'stroke-linejoin' => true,
					'stroke-width'    => true,
				),
				'g'        => array(
					'id'        => true,
					'data-name' => true,
					'transform' => true,
				),
		
			);
			// Allow inline style tag.
			$allowed_html['style'] = true;
			$allowed_html          = array_merge( $allowed_html, $script_tag );
		
			return $allowed_html;
		}

		/**
		* Adds button style class to the body classes.
		*
		* @param array $classes Existing body classes.
		* @return array Modified body classes.
		*/
		public function gdi_add_button_style_class( $classes ) {
			// Ensure ACF is available and the function exists.
			if ( function_exists( 'get_field' ) ) {
				// Retrieve the button style from ACF.
				$button_style = get_field( 'button_style_settings', 'option' );
				$button_border_style = isset( $button_style['button_border_style'] ) ? $button_style['button_border_style'] : '';
				// Check if the button style is set and is an array.
				if ( ! empty( $button_border_style ) ) {
					// Sanitize and add the button style class to the classes array.
					$classes[] = esc_attr( $button_style['button_border_style'] );
				}
			}
		
			return $classes;
		}

	}
}

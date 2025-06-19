<?php
/**
 * GDI Network main class
 */

defined( 'ABSPATH' ) || die;

if ( ! class_exists( 'GDI_Network' ) ) {

	class GDI_Network {

		/**
		 * @var Singleton The reference the *Singleton* instance of this class
		 */
		private static $instance;

		/**
		 * Returns the *Singleton* instance of this class.
		 *
		 * @return Singleton The *Singleton* instance.
		 */
		public static function get_instance() {

			if ( null === self::$instance ) {
				self::$instance = new self();
			}

			return self::$instance;
		}

		/**
		 * Protected constructor to prevent creating a new instance of the
		 * *Singleton* via the `new` operator from outside of this class.
		 */
		private function __construct() {
			$this->init();
		}

		/**
		 * Init the plugin
		 */
		public function init() {

			$this->gdi_network_add_new_site_settings();

		}

		/**
		 * Add New Site Settings.
		 */
		public function gdi_network_add_new_site_settings() {			
			add_action( 'admin_enqueue_scripts', array( $this, 'gdi_network_admin_scripts' ) );

			add_action( 'wp_initialize_site', array( $this, 'gdi_network_add_new_site_settings_callback' ), 9999, 1 );
			add_action( 'wp_initialize_site', array( $this, 'gdi_activate_defaults_callback' ), 9999, 1 );
			
		}

		/**
		 * Enqueue JS for admin network pages.
		 *
		 * @since 1.0.0
		 */
		public function gdi_network_admin_scripts() {
			// Enqueue admin script.
			wp_enqueue_script( 'gdi-network-admin-js', GDI_NETWORK_URL . 'assets/js/gdi-network-admin.js', array( 'jquery' ), time(), true );
		}

		/**
		 * Store settings on site initialization.
		 *
		 * @param $new_site
		 * @param $old_site
		 *
		 * @return void
		 *
		 * @since: 1.0.0
		 */
		public function gdi_network_add_new_site_settings_callback( $new_site ) {
			$blog_id   = $new_site->id;
			check_admin_referer( 'add-blog', '_wpnonce_add-blog' );

			// phpcs:ignore
			switch_to_blog( $blog_id ); // phpcs:ignore

			switch_theme( 'great-day-improvements' );
			activate_plugins( 'custom-contact-form/custom-contact-form.php' );
			activate_plugins( 'better-by-default/better-by-default.php' );

			restore_current_blog();
	
			$this->clone_contact_forms_to_subsite($blog_id);
			$this->gdi_update_better_by_default_option( $blog_id );
		}

		/**
		 * Activate plugin/themes on site initialization.
		 *
		 * @param $new_site
		 * @param $old_site
		 *
		 * @return void
		 *
		 * @since: 1.0.0
		 */
		public function gdi_activate_defaults_callback( $new_site ) {
			$blog_id = $new_site->id;
			// phpcs:ignore
			switch_to_blog( $blog_id );
			activate_plugins( 'gdi-site-wizard/gdi-site-wizard.php' );
			restore_current_blog();
		}
	
		/**
		 * Clone all 'Contact-forms' posts from the current site to the specified subsite.
		 *
		 * This function copies all posts of a specific custom post type (contact-forms)
		 * to a specified blog ID (subsite) in a multisite network. The function switches
		 * to the destination site, duplicates each post, its metadata, and associated taxonomies.
		 *
		 * @param int $destination_blog_id The blog ID of the subsite to which posts will be cloned.
		 * @return void
		 */
		public function clone_contact_forms_to_subsite( $destination_blog_id ) {
			// Validate destination blog ID to prevent accidental switches.
			if ( ! is_int( $destination_blog_id ) || $destination_blog_id <= 0 ) {
				return;
			}
			// phpcs:ignore
			switch_to_blog( GDI_MAIN_SITE_ID );

			$ccf_settings = get_option( 'ccf_settings' );


			$contact_form_query = new \WP_Query( array(
				'post_type'      => 'contact-forms',
				'post_status'    => 'publish',
				'posts_per_page' => -1,
				'fields'         => 'ids',
			) );

			if ( $contact_form_query->have_posts() ) {
				$contact_forms = $contact_form_query->posts;
				if ( ! empty( $contact_forms ) && is_array( $contact_forms ) ) {
					foreach ( $contact_forms as $post_id ) {
						// Switch to the source site to get post data.
						
						// phpcs:ignore
						switch_to_blog( GDI_MAIN_SITE_ID );
						$post_data = get_post( $post_id, ARRAY_A );
						$meta_data = get_post_meta( $post_id );
		
						// Skip if post data retrieval fails.
						if ( ! $post_data || is_wp_error( $post_data ) ) {
							continue;
						}
		
						// Unset fields that should not be duplicated in the new post.
						unset(
							$post_data['ID'],
							$post_data['post_date'],
							$post_data['post_date_gmt'],
							$post_data['post_modified'],
							$post_data['post_modified_gmt']
						);
		
						// Switch to the destination site for inserting the post.
						// phpcs:ignore
						switch_to_blog( $destination_blog_id );
						$new_post_id = wp_insert_post( $post_data );
		
						// Check if wp_insert_post failed, continue to the next post if so.
						if ( is_wp_error( $new_post_id ) || ! $new_post_id ) {
							restore_current_blog();
							continue;
						}
		
						// Clone metadata if it exists.
						if ( ! empty( $meta_data ) && is_array( $meta_data ) ) {
							foreach ( $meta_data as $meta_key => $meta_values ) {
								if ( ! empty( $meta_values ) && is_array( $meta_values ) ) {
									foreach ( $meta_values as $meta_value ) {
										add_post_meta( $new_post_id, sanitize_key( $meta_key ), maybe_unserialize( $meta_value ) );
									}
								}
							}
						}
		
						// Restore to the original site to retrieve terms.
						restore_current_blog();
		
						// Clone associated taxonomy terms for 'contact_category' specifically.
						$taxonomy = 'contact_category';
						
						// phpcs:ignore
						switch_to_blog( GDI_MAIN_SITE_ID );
						$terms = wp_get_object_terms( $post_id, $taxonomy, array( 'fields' => 'slugs' ) );
		
						restore_current_blog();
						// Set terms for the new post if they exist and are valid.
		
						// phpcs:ignore
						switch_to_blog( $destination_blog_id );
						if ( ! empty( $terms ) && ! is_wp_error( $terms ) ) {
							$terms_ids = wp_set_object_terms( $new_post_id, $terms, $taxonomy, false );
							$term_id = isset( $terms_ids[0] ) ? $terms_ids[0] : '';
							update_field( 'form_category', $term_id, $new_post_id );
						}
						
						$settings = array(
							'crm_lead_web_api'        => isset( $ccf_settings['crm_lead_web_api'] ) ? sanitize_text_field( $ccf_settings['crm_lead_web_api'] ) : '',
							'google_captcha_sitekey'  => isset( $ccf_settings['google_captcha_sitekey'] ) ? sanitize_text_field( $ccf_settings['google_captcha_sitekey'] ) : '',
							'google_captcha_secretkey' => isset( $ccf_settings['google_captcha_secretkey'] ) ? sanitize_text_field( $ccf_settings['google_captcha_secretkey'] ) : '',
						);
						update_option( 'ccf_settings', $settings );
		
						restore_current_blog();
					}
					// Restore to original blog after all operations are done.
					restore_current_blog();
				}
			} else {
				return;
			}
		}


		/**
		 * Updates the "Better By Default" options for a destination blog based on values from a source blog.
		 *
		 * @param int $destination_blog_id The ID of the destination blog where options should be updated.
		 */
		public function gdi_update_better_by_default_option( $destination_blog_id ) {
			// Validate the destination blog ID to prevent accidental switches.
			if ( ! is_int( $destination_blog_id ) || $destination_blog_id <= 0 ) {
				return;
			}

			// Define the option keys to be updated.
			$option_keys = array(
				'better_by_default_simplify_option',
				'better_by_default_performance_option',
				'better_by_default_miscellaneous_option',
				'better_by_default_personalize_option',
				'better_by_default_protect_option',
			);

			// Store the retrieved options from the source blog.
			$source_options = array();

			// phpcs:ignore
			switch_to_blog( GDI_MAIN_SITE_ID );
			$header_script = get_field('gdi_scripts_in_header', 'option');
			$footer_script = get_field('gdi_scripts_in_footer', 'option');

			foreach ( $option_keys as $key ) {
				$option_value = get_option( $key );
				if ( is_array( $option_value ) ) { // Ensure the option is an array before storing it.
					$source_options[ $key ] = $option_value;
				}
			}

			restore_current_blog();

			// phpcs:ignore
			switch_to_blog( $destination_blog_id );

			if( !empty( $source_options ) && is_array( $source_options ) ) {
				foreach ( $source_options as $key => $value ) {
					update_option( $key, $value );
				}
			}
			update_field('gdi_scripts_in_header', $header_script, 'option');
			update_field('gdi_scripts_in_footer', $footer_script, 'option');

			restore_current_blog();
		}

	}
}

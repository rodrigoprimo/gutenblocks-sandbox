<?php
/**
 * GDI Admin class.
 *
 * Handles the admin operations and settings.
 *
 * @since 1.0.0
 * @package gdi
 */

defined( 'ABSPATH' ) || die;

/**
 * Class GDI_Admin
 *
 * Handles GDI admin settings, script enqueue, and ACF field saving.
 *
 * @since 1.0.0
 */
if ( ! class_exists( 'GDI_Admin' ) ) {

	class GDI_Admin {

		/**
		 * Initialize hooks for admin operations.
		 *
		 * @since 1.0.0
		 */
		public function load() {
			add_action( 'admin_enqueue_scripts', array( $this, 'gdi_site_wizard_admin_scripts' ) );
			add_action( 'activated_plugin', array( $this, 'gdi_activation_redirect' ), 10, 1 );
			add_action( 'acf/options_page/save', array( $this, 'gdi_setup_wizard_save_acf_fields' ), 10, 2 );
			
			// Callback function to reset style guide options for the site wizard Plugin.
			add_action( 'wp_ajax_reset_style_guide_options', array( $this, 'reset_style_guide_options_callback' ) );	
			
		}

		/**
		 * Add admin menu and enqueue scripts.
		 *
		 * @since 1.0.0
		 */
		public function gdi_admin_menu() {
			
		}

		/**
		 * Redirect to settings page after plugin activation.
		 *
		 * @param string $plugin Path to the plugin file relative to the plugins directory.
		 *
		 * @since 1.0.0
		 */
		public function gdi_activation_redirect( $plugin ) {
			if ( GDI_BASENAME === $plugin ) {
				wp_safe_redirect( admin_url( 'admin.php?page=gdi-settings' ), 302 );
				exit;
			}
		}

		/**
		 * Enqueue JS and CSS files for admin pages.
		 *
		 * @since 1.0.0
		 */
		public function gdi_site_wizard_admin_scripts($hook) {
			if ( 'toplevel_page_gdi-settings' === $hook ) {
				// Enqueue admin script with localized data for AJAX.
				wp_enqueue_script( 'gdi-admin-js', GDI_URL . 'assets/js/gdi-admin.js', array( 'jquery' ), '2.0.1', true );

				wp_localize_script(
					'gdi-admin-js',
					'siteWizardConfig',
					array(
						'ajaxUrl'    => admin_url('admin-ajax.php'), // AJAX URL for WordPress
						'ajax_nonce' => wp_create_nonce( 'ajax_nonce' ),
					)
				);

				// Enqueue admin CSS.
				wp_enqueue_style( 'gdi-wizard-admin-css', GDI_URL . 'assets/css/gdi-site-wizard.css', array(), '1.2' );

			}
		}

		/**
		 * Save ACF fields after form submission on the GDI settings page.
		 *
		 * This function is triggered when the "gdi-settings" options page is saved.
		 * It updates various site settings, including the theme, site title, logo,
		 * homepage, and auto-creates specified pages based on user selections.
		 *
		 * @param int|string $post_id   ID of the post being saved, or 'options' for ACF options.
		 * @param string     $menu_slug Slug of the ACF options page being saved.
		 *
		 * @since 1.0.0
		 */
		public function gdi_setup_wizard_save_acf_fields( $post_id, $menu_slug ) {
			// Ensure we’re only targeting the "gdi-settings" options page.
			if ( 'gdi-settings' !== $menu_slug ) {
				return;     
			}

			$wizard_data = filter_input( INPUT_POST, 'acf', FILTER_SANITIZE_STRING, FILTER_REQUIRE_ARRAY );
			
			// Retrieve ACF field values from the 'gdi-settings' options page.
			$selected_theme                			= isset( $wizard_data['field_670787344bbc0'] ) ? $wizard_data['field_670787344bbc0'] : get_field( 'gdi_select_theme', 'option' );
			$site_title                				= isset( $wizard_data['field_670788ad24569'] ) ? $wizard_data['field_670788ad24569'] : get_field( 'gdi_site_title', 'option' );
			$site_logo                 				= get_field( 'gdi_site_logo', 'option' );
			$site_favicon            				= get_field( 'gdi_favicon', 'option' );
			$gdi_auto_create_pages 					= get_field( 'gdi_auto_create_pages', 'option' );
			$gdi_auto_create_pages_list 			= isset( $gdi_auto_create_pages['gdi_auto_create_pages_list'] ) ? $gdi_auto_create_pages['gdi_auto_create_pages_list'] : array();
			$page_for_homepage    	 				= get_field( 'select_page_for_homepage', 'option' );
			$timezone                				= isset( $wizard_data['field_67346281b31ce'] ) ? $wizard_data['field_67346281b31ce'] : get_field( 'gdi_timezone', 'option' );
			
			// Prepare settings array.
			$gdi_settings = array(
				'stylesheet' => $selected_theme,
				'blogname'   => $site_title,
			);

			// Switch to the selected theme.
			switch_theme( $selected_theme );

			// Set the custom logo if provided.
			if ( ! empty( $site_logo ) ) {
				set_theme_mod( 'custom_logo', $site_logo );
			}

			// Set the site favicon if provided.
			update_option('site_icon', $site_favicon);

			// Check if the page ID is valid
			if ( !empty( $page_for_homepage ) && get_post($page_for_homepage)) {
				// Update the 'page_on_front' option to the desired page ID
				update_option('page_on_front', $page_for_homepage);
				
				// Set the 'show_on_front' option to 'page'
				update_option('show_on_front', 'page');
			}

			if ( $timezone ) {
				// Check if $timezone is a named timezone or a UTC offset
				if ( in_array( $timezone, timezone_identifiers_list(), true ) ) {
					// It's a named timezone (e.g., 'America/New_York')
					update_option('timezone_string', $timezone);
					update_option('gmt_offset', ''); // Clear gmt_offset when using timezone_string
				} elseif (preg_match('/^UTC([+-]\d{1,2}(?:\.\d{1,2}|:\d{2})?)$/', $timezone, $matches)) {
					// It's a UTC offset (e.g., 'UTC-3:30')
					$gmt_offset = $matches[1]; // Extract the offset part (e.g., '-3:30')
					update_option('timezone_string', ''); // Clear timezone_string when using gmt_offset
					update_option('gmt_offset', $gmt_offset);
					
				}
            }
			// Auto-create pages based on the user's selections.
			if ( ! empty( $gdi_auto_create_pages_list ) && is_array( $gdi_auto_create_pages_list ) ) {
				foreach ( $gdi_auto_create_pages_list as $page_data ) {
					$page_title    = isset( $page_data['page']['page_title'] ) ? sanitize_text_field( $page_data['page']['page_title'] ) : '';
					$page_slug     = isset( $page_data['page']['page_slug'] ) ? sanitize_title( $page_data['page']['page_slug'] ) : '';
					$page_template = isset( $page_data['page']['page_template'] ) ? sanitize_text_field( $page_data['page']['page_template'] ) : '';
					
					if( !empty( $page_title ) && !empty( $page_slug ) && !empty( $page_template ) ) {
						// Load template content if it exists.
						$template_path = GDI_PATH . 'templates/' . $page_template . '.html';
						$page_content = file_exists( $template_path ) ? file_get_contents( $template_path ) : '';

						$image_urls = ['https://greatdayimprovements-sandboxes.go-vip.net/greatdayimprovements/wp-content/uploads/sites/2/2024/12/placeholder.png']; 
		
						foreach ($image_urls as $image_url) {
							// Use media_sideload_image to upload the image
							$temp_file = download_url($image_url);
							if (!is_wp_error($temp_file)) {
								$file_array = array(
									'name' => basename($image_url), // Get the image name
									'tmp_name' => $temp_file // The temporary file path
								);
				
								// Check if the upload is successful
								$attachment_id = media_handle_sideload($file_array, 0);
								if (!is_wp_error($attachment_id)) {
									$new_image_url = wp_get_attachment_url($attachment_id);
									$subsite_url = site_url();
									// Check if $subsite_url is already set and if the new_image_url doesn't contain it
									if (!empty($subsite_url) && strpos($new_image_url, $subsite_url) === false) {
										// Parse the original URL.
										$parsed_url = wp_parse_url($new_image_url);
		
										// Rebuild the new URL using the subsite URL.
										$new_image_url = $subsite_url . str_replace(network_site_url(), '', $parsed_url['path']);
									}
									// Update the post content with the new image URLs (you can customize this part)
									$page_content = str_replace($image_url, $new_image_url, $page_content);
								}
							}
						}
						
						// Prepare page arguments for the new page.
						$page_args = array(
							'post_status' => 'draft',
							'post_type'   => 'page',
							'post_title'  => $page_title,
							'post_name'   => $page_slug,
							'post_content' => wp_slash( $page_content ),
						);
		
						// Insert the new page.
						$inserted_page_id = wp_insert_post( $page_args );
		
						// Assign page template if available.
						if ( $inserted_page_id && ! empty( $page_template ) ) {
							update_post_meta( $inserted_page_id, '_wp_page_template', $page_template );
						}
					}
				}
			}

			// Update WordPress options with the GDI settings.
			foreach ( $gdi_settings as $option_name => $option_value ) {
				update_option( $option_name, sanitize_text_field( $option_value ), false );
			}

			update_field('gdi_auto_create_pages', '', 'option');

		}

		/**
		 * Resets the style guide options to their default values.
		 *
		 * This function is called via an AJAX request and updates the ACF fields
		 * for color settings, font family settings, and button style settings
		 * to their predefined default values.
		 *
		 * @return void
		 */
		public function reset_style_guide_options_callback() {
			// Validate nonce for security.
			check_ajax_referer('ajax_nonce', 'nonce');

			// Define default values for color settings.
			$default_color_settings = [
				'gdi_primary' => '#FFA000',
				'gdi_secondary' => '#00358A',
				'gdi_site_background_color' => '#FFFFFF',
				'gdi_buttons' => '#FFA000',
				'gdi_button_hover' => '#FFA000',
				'button_border' => '#FFA000',
				'button_text' => '#FFFFFF',
				'button_hover_text' => '#FFFFFF',
				'gdi_schedule_quote_button' => '#FF5000',
				'gdi_schedule_quote_hover_button' => '#FF5000',
			];

			// Update color settings.
			update_field('color_settings', $default_color_settings, 'option');

			// Define default values for font family settings.
			$default_font_family_settings = [
				'header_font' => 'Sentinel',
				'body_font' => 'Graphik',
			];

			// Update font family settings.
			update_field('font_family_settings', $default_font_family_settings, 'option');

			// Define default values for button style settings.
			$default_button_style_settings = [
				'button_border_style' => 'gdi-btn-square',
			];

			// Update button style settings.
			update_field('button_style_settings', $default_button_style_settings, 'option');

			// Send a success response back to the AJAX request.
			wp_send_json_success();
		}
	}
}

<?php
/**
 * Class for managing ACF settings in the GDI theme.
 *
 * This class handles various ACF-related settings such as loading/saving JSON paths,
 * dynamically populating ACF fields, and setting default values for ACF fields.
 *
 * @package gdi
 * @since 1.0.0
 */

defined( 'ABSPATH' ) || die;

if ( ! class_exists( 'GDI_ACF_Settings' ) ) {

	/**
	 * Class GDI_ACF_Settings.
	 *
	 * Handles ACF settings like JSON paths and field population.
	 *
	 * @since 1.0.0
	 */
	class GDI_ACF_Settings {

		/**
		 * Load ACF hooks.
		 *
		 * Registers all necessary filters for handling ACF settings.
		 *
		 * @since 1.0.0
		 */
		public function load() {
			add_filter( 'acf/settings/load_json', [ $this, 'set_acf_json_load_point' ] );

			// phpcs:ignore 
			// add_filter( 'acf/settings/save_json', array( $this, 'gdi_acf_json_save_point' ) ); // phpcs:ignore 
			add_filter( 'acf/load_field/key=field_670788ad24569', [ $this, 'set_dynamic_site_title' ] );
			add_filter( 'acf/load_field/key=field_670787344bbc0', [ $this, 'populate_theme_choices' ] );
			add_filter( 'acf/load_field/key=field_670ce5ce35bc2', [ $this, 'set_dynamic_project_id' ] );
			add_filter( 'acf/load_field/key=field_67078c492456b', [ $this, 'set_dynamic_web_logo' ] );
			add_filter( 'acf/load_field/key=field_671b39f3e6df4', [ $this, 'gdi_set_dynamic_homepage_value' ] );
			add_filter( 'acf/load_field/key=field_67346281b31ce', [ $this, 'populate_timezone_choices' ] );
			add_filter( 'acf/load_field/key=field_67059c495369a', [ $this, 'gdi_set_favicon' ] );
		}

		/**
		 * Set the JSON load path for ACF.
		 *
		 * Adds a custom path for loading ACF JSON files.
		 *
		 * @param array $paths The existing ACF JSON paths.
		 * @return array Updated array of JSON paths.
		 * @since 1.0.0
		 */
		public function set_acf_json_load_point( $paths ) {
			// Remove the default ACF path.
			unset( $paths[0] );

			// Add custom path for loading ACF JSON files.
			$paths[] = GDI_PATH . '/includes/acf-json';

			return $paths;
		}

		/**
		 * Save updated acf-json path.
		 *
		 * @param string $path acf-json path.
		 * @return $path return updated path.
		 *
		 * @since 1.0.0
		 */
		public function gdi_acf_json_save_point( $path ) {

			$path = GDI_PATH . '/includes/acf-json';
			// return.
			return $path;
		}

		/**
		 * Set the default value of the site title field dynamically.
		 *
		 * Updates the default value of the site title field based on the current site name
		 * when on the GDI settings page in the admin.
		 *
		 * @param array $field The ACF field settings.
		 * @return array Updated field settings with default value.
		 * @since 1.0.0
		 */
		public function set_dynamic_site_title( $field ) {
			$current_page = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_SPECIAL_CHARS );

			// Only update default value on the GDI settings page.
			if ( 'gdi-settings' === $current_page ) {
				$field['default_value'] = esc_html( get_bloginfo( 'name' ) );
				$field['value'] = esc_html( get_bloginfo( 'name' ) );
			}

			return $field;
		}

		/**
		 * Populate the theme choices in a select ACF field.
		 *
		 * Dynamically loads and populates all available themes in the ACF select field on the GDI settings page.
		 *
		 * @param array $field The ACF field settings.
		 * @return array Updated field settings with theme choices.
		 * @since 1.0.0
		 */
		public function populate_theme_choices( $field ) {
			$current_page = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_SPECIAL_CHARS );
		
			// Only populate choices on the GDI settings page.
			if ( 'gdi-settings' === $current_page ) {
				$active_theme = wp_get_theme(); // Get the active theme object

				if ( ! empty( $active_theme ) ) {
					// If a child theme is active, this will use the child theme's slug.
					// If only a parent theme is active, this will use the parent theme's slug.
					$theme_slug = ! empty( $active_theme->get_stylesheet() ) ? $active_theme->get_stylesheet() : $active_theme->get_template();
					
					$field['default_value'] = $theme_slug;  // Set default value
					$field['value'] = $theme_slug;
				}
			}
		
			return $field;
		}

		/**
		 * Dynamically sets the Web Logo field value from the Customizer.
		 *
		 * @param array $field The ACF field array.
		 * @return array Modified field array with dynamic default value.
		 */
		public function set_dynamic_web_logo( $field ) {
			$current_page = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_SPECIAL_CHARS );

			// Only update default value on the GDI settings page.
			if ( 'gdi-settings' === $current_page ) {

				// Get the theme logo from the customizer.
				$dynamic_logo_id = get_theme_mod( 'custom_logo' );

				if ( $dynamic_logo_id ) {
					// Get the logo URL using the attachment ID.
					// $dynamic_logo_url = wp_get_attachment_image_url( $dynamic_logo_id, 'full' );
					// Set the value for the web logo field.
					$field['default_value'] = $dynamic_logo_id;
					if( !isset( $field['value'] ) || empty( $field['value'] ) ) {
						$field['value'] = $dynamic_logo_id;
					}
				}
			}

			return $field;
		}

		/**
		 * Set the dynamic homepage value for the ACF field on the GDI settings page.
		 *
		 * This method checks if the current page is the GDI settings page and, if so,
		 * retrieves the ID of the current front page. It then sets this ID as the value
		 * of the ACF field.
		 *
		 * @param array $field The ACF field array being loaded.
		 * 
		 * @return array The modified ACF field array with the homepage ID set as the value,
		 *               if on the GDI settings page.
		 */
		public function gdi_set_dynamic_homepage_value( $field ) {
			// Get the current page from the query parameters
			$current_page = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_SPECIAL_CHARS );

			// Only update the value if on the GDI settings page
			if ( 'gdi-settings' === $current_page ) { 
				// Get the ID of the current front page
				$homepage_id = get_option( 'page_on_front' );

				// Set the current front page ID as the value
				if ( !empty( $homepage_id ) ) {
					$field['value'] = $homepage_id; // Set the value to the homepage ID
				}
			}
			
			return $field; // Return the modified field array
		}

		/**
		 * Populate timezone choices dynamically for ACF field.
		 *
		 * @param array $field The ACF field being loaded.
		 * @return array The modified field with dynamic timezone choices.
		 */
		public function populate_timezone_choices( $field ) {
			$current_page = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_SPECIAL_CHARS );

			// Only update the value if on the GDI settings page
			if ( 'gdi-settings' === $current_page ) {

				// Get all timezones using timezone_identifiers_list()
				$timezones = timezone_identifiers_list();

				// Initialize choices array
				$choices = [];

				// Populate the choices array with timezone identifiers
				foreach ( $timezones as $timezone ) {
					// Sanitize the timezone key and label
					$choices[ sanitize_text_field( $timezone ) ] = esc_html( $timezone );
				}

				// Add custom manual offsets after the dynamic timezones
				$manual_offsets = [
					'UTC-12'  => 'UTC-12',
					'UTC-11.5' => 'UTC-11:30',
					'UTC-11'  => 'UTC-11',
					'UTC-10.5' => 'UTC-10:30',
					'UTC-10'  => 'UTC-10',
					'UTC-9.5' => 'UTC-9:30',
					'UTC-9'   => 'UTC-9',
					'UTC-8.5' => 'UTC-8:30',
					'UTC-8'   => 'UTC-8',
					'UTC-7.5' => 'UTC-7:30',
					'UTC-7'   => 'UTC-7',
					'UTC-6.5' => 'UTC-6:30',
					'UTC-6'   => 'UTC-6',
					'UTC-5.5' => 'UTC-5:30',
					'UTC-5'   => 'UTC-5',
					'UTC-4.5' => 'UTC-4:30',
					'UTC-4'   => 'UTC-4',
					'UTC-3.5' => 'UTC-3:30',
					'UTC-3'   => 'UTC-3',
					'UTC-2.5' => 'UTC-2:30',
					'UTC-2'   => 'UTC-2',
					'UTC-1.5' => 'UTC-1:30',
					'UTC-1'   => 'UTC-1',
					'UTC-0.5' => 'UTC-0:30',
					'UTC+0'   => 'UTC+0',
					'UTC+0.5' => 'UTC+0:30',
					'UTC+1'   => 'UTC+1',
					'UTC+1.5' => 'UTC+1:30',
					'UTC+2'   => 'UTC+2',
					'UTC+2.5' => 'UTC+2:30',
					'UTC+3'   => 'UTC+3',
					'UTC+3.5' => 'UTC+3:30',
					'UTC+4'   => 'UTC+4',
					'UTC+4.5' => 'UTC+4:30',
					'UTC+5'   => 'UTC+5',
					'UTC+5.5' => 'UTC+5:30',
					'UTC+5.75' => 'UTC+5:45',
					'UTC+6'   => 'UTC+6',
					'UTC+6.5' => 'UTC+6:30',
					'UTC+7'   => 'UTC+7',
					'UTC+7.5' => 'UTC+7:30',
					'UTC+8'   => 'UTC+8',
					'UTC+8.5' => 'UTC+8:30',
					'UTC+8.75' => 'UTC+8:45',
					'UTC+9'   => 'UTC+9',
					'UTC+9.5' => 'UTC+9:30',
					'UTC+10'  => 'UTC+10',
					'UTC+10.5' => 'UTC+10:30',
					'UTC+11'  => 'UTC+11',
					'UTC+11.5' => 'UTC+11:30',
					'UTC+12'  => 'UTC+12',
					'UTC+12.75' => 'UTC+12:45',
					'UTC+13'  => 'UTC+13',
					'UTC+13.75' => 'UTC+13:45',
					'UTC+14'  => 'UTC+14'
				];

				// Merge manual offsets with dynamically populated timezones
				$choices = array_merge( $choices, $manual_offsets );

				// Set the field choices
				$field['choices'] = $choices;
				// Set the field value to the current timezone_string value
				// Get the current timezone or offset
				$current_timezone = get_option( 'timezone_string' );
				if ( ! $current_timezone ) {
					$gmt_offset = get_option( 'gmt_offset' );
					if ( $gmt_offset !== '' ) {
						$current_timezone = 'UTC' . ( $gmt_offset >= 0 ? '+' : '' ) . $gmt_offset;
					}
				}
				if ( $current_timezone ) {
					$field['default_value'] = $current_timezone;
					$field['value'] 		= $current_timezone;
				}
			}

			return $field;
		}

		/**
		 * Updates the default value of a field with the WordPress Site Icon (Favicon).
		 *
		 * This function checks if the current admin page is the "GDI Settings" page.
		 * If true, it fetches the Site Icon (Favicon) attachment ID from WordPress options
		 * and sets it as the default value for the field.
		 *
		 * @param array $field The field configuration array passed by the filter.
		 *
		 * @return array The modified field configuration array with updated default value.
		 */
		public function gdi_set_favicon( $field ) {
			// Retrieve the current admin page.
			$current_page = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_SPECIAL_CHARS );

			// Update the field only on the "GDI Settings" page.
			if ( 'gdi-settings' === $current_page ) {
				// Fetch the Site Icon (Favicon) ID from WordPress options.
				$site_icon_id = get_option( 'site_icon' );
				// Set the attachment ID as the default value for the field.
				$field['default_value'] = $site_icon_id;

				// If the field's value is not already set, assign the default.
				if ( ! isset( $field['value'] ) || empty( $field['value'] ) ) {
					$field['value'] = $site_icon_id;
				}
			}

			return $field;
		}

	}
}
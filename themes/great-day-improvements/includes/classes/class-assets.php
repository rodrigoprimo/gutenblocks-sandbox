<?php
/**
 * Enqueue theme assets
 *
 * @package great-day-improvements
 */

namespace GREAT_DAY_IMPROVEMENTS\Includes;

use GREAT_DAY_IMPROVEMENTS\Includes\Traits\Singleton;

/**
 * Class Assets
 */
class Assets {
	use Singleton;

	/**
	 * Construct method.
	 */
	protected function __construct() {

		// load class.
		$this->setup_hooks();
	}

	/**
	 * To register action/filter.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	protected function setup_hooks() {

		/**
		 * Actions.
		 */
		add_action( 'init', array( $this, 'remove_wp_emoji' ) );
		// add_action( 'init', array( $this, 'move_scripts_to_footer' ) ); // phpcs:ignore Generic.Commenting.Todo.Found -- This line is intentionally commented out.
		add_action( 'wp_enqueue_scripts', array( $this, 'register_styles' ) );
		add_action( 'wp_enqueue_scripts', array( $this, 'register_scripts' ) );
		/**
		 * The 'enqueue_block_assets' hook includes styles and scripts both in editor and frontend,
		 * except when is_admin() is used to include them conditionally
		 */
		add_action( 'enqueue_block_assets', array( $this, 'enqueue_editor_assets' ) );
		add_action( 'wp_footer', array( $this, 'enqueue_editor_assets' ) );
		add_action( 'upload_mimes', array( $this, 'add_file_types_to_uploads' ) ); //phpcs:ignore WordPressVIPMinimum.Hooks.RestrictedHooks.upload_mimes

		add_filter( 'script_loader_tag', array( $this, 'script_additional_attrs' ), 10, 2 );
		add_action( 'wp_print_footer_scripts', array( $this, 'lazy_load_scripts' ) );
		add_filter( 'should_load_separate_core_block_assets', '__return_true' );
		add_action( 'wp_enqueue_scripts', array( $this, 'load_view_js_in_footer' ), 999 );

		add_filter( 'wp_theme_json_data_theme', array( $this, 'filter_theme_json_theme' ) );

		add_action( 'rest_api_init', array( $this, 'register_brand_posts_endpoint' ) );

		add_action( 'wp_ajax_gdi_reviews_sync', array( $this, 'gdi_reviews_ajax_sync_callback' ) );

		add_filter( 'acf/load_field/key=field_675ab1c42e75b', [ $this, 'gdi_get_company_lists' ] );

		add_action( 'init', array( $this, 'gdi_sync_review_cron_schedule' ) );

		add_action( 'gdi_sync_review_cron_hook', array( $this, 'gdi_sync_review_cron_hook_function' ) );

		add_action( 'pre_get_posts', array( $this, 'gdi_vip_custom_search_query' ) );

	}

	// Hook into WordPress to schedule the cron event
	public function gdi_sync_review_cron_schedule() {
		if ( !wp_next_scheduled('gdi_sync_review_cron_hook') ) {

			wp_schedule_event( strtotime( '11:00:00 PM' ), 'daily',  'gdi_sync_review_cron_hook', array( 1 ) );
		}
	}

	public function gdi_sync_review_cron_hook_function($page) {
		// Define minimum rating and get the last sync time
		$minimum_rating 	= get_field('minimum_rating', 'option');  // Get last sync time
		$last_sync_time 	= get_field('field_last_review_sync_time', 'option');  // Get last sync time
		$selected_companies =  $this->get_company_review_summary();

		// Initialize an empty array to store the processed values
		$companies = array();

		// Loop through the received array and create a new structure
		if( !empty( $selected_companies ) && is_array( $selected_companies ) ) {
			foreach ($selected_companies as $company_id => $company_name) {
				$companies[] = array(
					'value' => $company_id,  // Assign company ID to 'value'
					'label' => $company_name // Assign company name to 'label'
				);
			}
		}

		$current_time 		= gmdate('Y-m-d H:i:s');
		
		// Call the function to sync the reviews
		$response = $this->sync_testimonial_reviews($minimum_rating, $last_sync_time, $companies, $page, $current_time );
		if ( isset( $response['pagination'] ) && $response['pagination'] ) {
			// If there's another page to fetch, schedule the next cron job with the next page number
			$next_page = $page + 1;
			wp_schedule_single_event( time() + 5, 'gdi_sync_review_cron_hook', array( $next_page ) );  // Run the next page after 5 seconds
		}
	}


	/**
	 * Register the Brand Posts REST API endpoint.
	 *
	 * Registers the custom REST API endpoint for retrieving Brand Posts.
	 *
	 * @since 1.0.0
	 */
	public function register_brand_posts_endpoint() {
		// Register a new REST route under the 'gdi/v1' namespace for Brand Posts.
		register_rest_route(
			'gdi/v1', // Namespace.
			'/brands', // Endpoint.
			array(
				'methods'             => 'GET',
				'callback'            => array( $this, 'get_brand_posts_callback' ),
				'permission_callback' => '__return_true', // Public access, adjust for security as needed.
			)
		);
	}

	/**
	 * Callback function to retrieve brand posts for the REST API.
	 *
	 * This function retrieves brand posts from the 'brands' custom post type.
	 * It uses transients for caching to improve performance.
	 *
	 * @param \WP_REST_Request $request The REST API request object.
	 * @return \WP_REST_Response The response containing brand posts data.
	 */
	public function get_brand_posts_callback( \WP_REST_Request $request ) {
		// Get the limit from the request, default to -1 (no limit)
		$limit = $request->get_param( 'limit' ) ? intval( $request->get_param( 'limit' ) ) : -1;

		// Define a transient key for caching the brand data
		$transient_key = 'gdi_brands_terms_data_' . $limit;

		// Attempt to retrieve the cached data from transient
		$brands_data = get_transient( $transient_key );

		// If transient is not set or expired, fetch the terms from the database
		if ( false === $brands_data || is_user_logged_in() || defined( 'REST_REQUEST' ) && REST_REQUEST ) {
			// Initialize an array to hold the brand data
			$brands_data = array();

			// Define the custom query arguments for the 'brands' custom post type
			$args = array(
				'post_type'              => 'brands',
				'posts_per_page'        => $limit,
				'post_status'           => 'publish', // Ensure only published posts are fetched
				'no_found_rows'         => true, // Performance optimization for no pagination
				'update_post_term_cache' => false,
				'update_post_meta_cache' => false,
			);

			// Execute the custom query
			$query = new \WP_Query( $args );

			// Check if the query returned any posts
			if ( $query->have_posts() ) {
				while ( $query->have_posts() ) {
					$query->the_post(); // Set up post data

					// Retrieve brand data
					$brand_id   = get_the_ID();
					$brand_name = get_the_title();
					$brand_url  = function_exists( 'get_field' ) ? get_field( 'brand_url', $brand_id ) : get_the_permalink();
					$brand_logo = function_exists( 'get_field' ) ? get_field( 'brand_logo', $brand_id ) : '';

					// Prepare the brand data to return
					$brands_data[] = array(
						'brand_id'   => $brand_id,
						'brand_name' => $brand_name,
						'brand_logo' => $brand_logo,
						'brand_url'  => $brand_url,
					);
				}
				wp_reset_postdata(); // Reset post data after custom query
			}

			// Cache the brand data for 30 minutes
			set_transient( $transient_key, $brands_data, 30 * MINUTE_IN_SECONDS );
		}

		// Return the brand data as a REST response
		return rest_ensure_response( $brands_data );
	}

	/**
	 * Remove Emoji from the page.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function remove_wp_emoji() {
		remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
		remove_action( 'admin_print_scripts', 'print_emoji_detection_script' );
		remove_action( 'wp_print_styles', 'print_emoji_styles' );
		remove_action( 'admin_print_styles', 'print_emoji_styles' );
	}

	/**
	 * Move render blocking JS to the footer.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function move_scripts_to_footer() {
		// Remove default jQuery registration through WordPress.
		wp_dequeue_script( 'jquery-core' );
		wp_dequeue_script( 'jquery-migrate' );
		wp_dequeue_script( 'wp-embed' );
		wp_deregister_script( 'jquery-core' );
		wp_deregister_script( 'jquery-migrate' );
		wp_deregister_script( 'wp-embed' );

		wp_enqueue_script( 'jquery-core', '/wp-includes/js/jquery/jquery.min.js', array(), GREAT_DAY_IMPROVEMENTS_THEME_VERSION, true );
	}

	/**
	 * Load critical CSS.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function hook_critical_css() {

		$response = wp_remote_get( GREAT_DAY_IMPROVEMENTS_BUILD_URI . '/inline.css' );   // phpcs:ignore

		if ( ! is_wp_error( $response ) ) {
			$css = wp_remote_retrieve_body( $response );
			wp_register_style( 'great-day-improvements-inline-css', false, array(), true, true );
			wp_add_inline_style( 'great-day-improvements-inline-css', $css );
			wp_enqueue_style( 'great-day-improvements-inline-css' );
		}
	}

	/**
	 * Register and Enqueue styles.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function register_styles() {

		$this->hook_critical_css();

		wp_enqueue_style( 'gdi-slick-style', GREAT_DAY_IMPROVEMENTS_LIBRARY_URI . '/css/slick.min.css', array(), '1.8.1', 'all' );

		// Register styles.
		wp_register_style( 'main-css', GREAT_DAY_IMPROVEMENTS_BUILD_URI . '/main.css', array(), filemtime( GREAT_DAY_IMPROVEMENTS_BUILD_PATH . '/main.css' ), 'all' );

		// Enqueue Styles.
		wp_enqueue_style( 'main-css' );
	}

	/**
	 * Register and Enqueue Scripts.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function register_scripts() {

		wp_register_script(
			'gdi-slick-script',
			GREAT_DAY_IMPROVEMENTS_LIBRARY_URI . '/js/slick.min.js',
			array( 'jquery-core' ),
			'1.8.1',
			array(
				'in_footer' => true,
			)
		);
		wp_enqueue_script( 'gdi-slick-script' );
		
		// Register scripts.
		wp_register_script( 'main-js', GREAT_DAY_IMPROVEMENTS_BUILD_URI . '/main.js', array( 'jquery-core' ), filemtime( GREAT_DAY_IMPROVEMENTS_BUILD_PATH . '/main.js' ), true );

		// Enqueue Scripts.
		wp_enqueue_script( 'main-js' );

		wp_localize_script(
			'main-js',
			'siteConfig',
			array(
				'ajaxUrl'    => admin_url( 'admin-ajax.php' ),
				'ajax_nonce' => wp_create_nonce( 'ajax_nonce' ),
			)
		);
	}

	/**
	 * Enqueue editor scripts and styles.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function enqueue_editor_assets() {

		// Editor CSS.
		if ( is_admin() ) {
			wp_enqueue_style(
				'great-day-improvements-editor-css',
				GREAT_DAY_IMPROVEMENTS_BUILD_URI . '/geditor.css',
				array(),
				filemtime( GREAT_DAY_IMPROVEMENTS_BUILD_PATH . '/geditor.css' ),
				'all'
			);
		}

		// Change block Priority to head.
		$blocks = \WP_Block_Type_Registry::get_instance()->get_all_registered();
		foreach ( $blocks as $block ) {
			if ( has_block( $block->name ) ) {
				wp_enqueue_style( $block->style );
			}
		}
	}

	/**
	 * Filters and updates the theme's JSON settings with a custom color palette.
	 *
	 * This function adds a custom color (`Primary`) to the theme's
	 * color palette and updates the theme JSON with the new data.
	 *
	 * @param WP_Theme_JSON $theme_json The theme JSON object to filter and update.
	 * @return WP_Theme_JSON The updated theme JSON object.
	 */
	public function filter_theme_json_theme( $theme_json ) {
		$color_settings 		= get_field( 'color_settings', 'option' );
		$font_family_settings 	= get_field( 'font_family_settings', 'option' );

		if ( $color_settings || $font_family_settings ) {

			// Colors
			$primary_color 			   = isset( $color_settings['gdi_primary'] ) ? $color_settings['gdi_primary'] : '#FFA000';
			$secondary_color 		   = isset( $color_settings['gdi_secondary'] ) ? $color_settings['gdi_secondary'] : '#00358A';
			$buttons_color 			   = isset( $color_settings['gdi_buttons'] ) ? $color_settings['gdi_buttons'] : '#FFA000';
			$buttons_text_color        = isset( $color_settings['button_text'] ) ? $color_settings['button_text'] : '#FFFFFF';
			$button_border_color       = isset( $color_settings['button_border'] ) ? $color_settings['button_border'] : '#FFA000';
			$button_hover_color 	   = isset( $color_settings['gdi_button_hover'] ) ? $color_settings['gdi_button_hover'] : '#FFA000';
			$button_hover_text_color   = isset( $color_settings['button_hover_text'] ) ? $color_settings['button_hover_text'] : '#FFFFFF';
			$schedule_quote_button 	   = isset( $color_settings['gdi_schedule_quote_button'] ) ? $color_settings['gdi_schedule_quote_button'] : '#FF5000';
			$schedule_quote_hover_button 	   = isset( $color_settings['gdi_schedule_quote_hover_button'] ) ? $color_settings['gdi_schedule_quote_hover_button'] : '#FF5000';
			$site_background_color 	   = isset( $color_settings['gdi_site_background_color'] ) ? $color_settings['gdi_site_background_color'] : '#FFFFFF';

			// Fonts
			$header_font 			= isset( $font_family_settings['header_font'] ) ? $font_family_settings['header_font'] : 'Sentinel';
			$body_font 				= isset( $font_family_settings['body_font'] ) ? $font_family_settings['body_font'] : 'Graphik';

			if ( is_object( $theme_json ) ) {
				$theme_data = $theme_json->get_data();

				if ( isset( $theme_data['settings']['color']['palette']['theme'] ) ) {
					$palette = $theme_data['settings']['color']['palette']['theme'];
					$palette = array_merge( $palette , array (
						array(
							'slug'  => 'primary',
							'color' => $primary_color,
							'name'  => __( 'Primary', 'great-day-improvements' ),
						),
						array(
							'slug'  => 'secondary',
							'color' => $secondary_color,
							'name'  => __( 'Secondary', 'great-day-improvements' ),
						),
						array(
							'slug'  => 'btn-bg-color',
							'color' => $buttons_color,
							'name'  => __( 'Button Background Color', 'great-day-improvements' ),
						),
						array(
							'slug'  => 'btn-text-color',
							'color' => $buttons_text_color,
							'name'  => __( 'Button Text Color', 'great-day-improvements' ),
						),
						array(
							'slug'  => 'btn-border-color',
							'color' => $button_border_color,
							'name'  => __( 'Button Border Color', 'great-day-improvements' ),
						),
						array(
							'slug'  => 'btn-hover-color',
							'color' => $button_hover_color,
							'name'  => __( 'Button Hover Background Color', 'great-day-improvements' ),
						),
						array(
							'slug'  => 'btn-hover-text-color',
							'color' => $button_hover_text_color,
							'name'  => __( 'Button Hover Text Color', 'great-day-improvements' ),
						),
						array(
							'slug'  => 'schedule-quote-button-bg-color',
							'color' => $schedule_quote_button,
							'name'  => __( 'Schedule Quote Button Background Color', 'great-day-improvements' ),
						),
						array(
							'slug'  => 'schedule-quote-hover-button-bg-color',
							'color' => $schedule_quote_hover_button,
							'name'  => __( 'Schedule Quote Hover Button Background Color', 'great-day-improvements' ),
						),
						array(
							'slug'  => 'site-background-color',
							'color' => $site_background_color,
							'name'  => __( 'Site Background color', 'great-day-improvements' ),
						),
					));
					$theme_data['settings']['color']['palette'] = $palette;
					$theme_json->update_with( $theme_data );
				}

				if ( isset( $theme_data['settings']['typography']['fontFamilies'] ) ) {
					$font_families = $theme_data['settings']['typography']['fontFamilies'];

				
					if( $header_font !== $body_font ) {

						// Initialize font mappings only if the fonts exist.
						$font_mappings = array();

						if ( $header_font ) {
							$font_mappings[ $header_font ] = 'primary';
						}

						if ( $body_font ) {
							$font_mappings[ $body_font ] = 'primary-body';
						}

						// Only update font families if there are valid font mappings.
						if ( ! empty( $font_mappings ) ) {
							$font_families = $this->update_font_family_slugs( $font_mappings, $font_families );
						}
					} else {
						
						$font_families = $this->duplicate_font_family_if_same($font_families, $header_font, $body_font);
					}

					$theme_data['settings']['typography']['fontFamilies'] = $font_families;

					$theme_json->update_with( $theme_data );
					
				}

			}
		}
	
		return $theme_json;
	}

	/**
	 * Action Function to add SVG support in file uploads.
	 *
	 * @param array $file_types Supported file types.
	 *
	 * @return array
	 * @since 1.0.0
	 */
	public function add_file_types_to_uploads( $file_types ) {
		if ( is_user_logged_in() && current_user_can( 'administrator' ) ) {
			$new_filetypes        = array();
			$new_filetypes['svg'] = 'image/svg+xml';
			$new_filetypes['mp4'] = 'video/mp4';
			$new_filetypes['mov'] = 'video/quicktime';
			$file_types           = array_merge( $file_types, $new_filetypes );
		}

		return $file_types;
	}

	/**
	 * Lazy load script code.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function lazy_load_scripts() {
		$timeout = '5';
		?>
		<script type="text/javascript" id="flying-scripts">const loadScriptsTimer = setTimeout(loadScripts,<?php echo esc_html( $timeout ); ?>* 1000
			)
			;const userInteractionEvents = ["mouseover", "keydown", "touchstart", "touchmove", "wheel"];
			userInteractionEvents.forEach(function (event) {
				window.addEventListener(event, triggerScriptLoader, {passive: !0})
			});

			function triggerScriptLoader() {
				loadScripts();
				clearTimeout(loadScriptsTimer);
				userInteractionEvents.forEach(function (event) {
					window.removeEventListener(event, triggerScriptLoader, {passive: !0})
				})
			}

			function loadScripts() {
				document.querySelectorAll("script[data-type='lazy']").forEach(function (elem) {
					elem.setAttribute("src", elem.getAttribute("data-src"))
				})
			}</script>
		<?php
	}


	/**
	 * Identify script and do the lazy load.
	 *
	 * @param string $tag Tags string.
	 * @param string $handle Handle name.
	 *
	 * @return string
	 * @since 1.0.0
	 */
	public function script_additional_attrs( $tag, $handle ) {
		if ( 'grs-ad' === $handle ) {
			return str_replace( ' src', ' data-type="lazy" data-src', $tag );
		}

		return $tag;
	}

	/**
	 * Loads block's view.js scripts in the footer.
	 */
	public function load_view_js_in_footer() {
		// Get all enqueued scripts.
		$scripts = wp_scripts();

		// Loop through all enqueued scripts.
		foreach ( $scripts->queue as $handle ) {
			// Check if the script is a view.js script.
			if ( strpos( $handle, 'view-script' ) !== false ) {
				// Change the 'group' property to true.
				$scripts->add_data( $handle, 'group', 1 );
			}
		}
	}


	/**
	 * Updates the font family array to map specific font names to their respective slugs.
	 *
	 * This function modifies the font family configuration by updating the slugs of multiple fonts
	 * within the 'theme' key of the font family array based on the provided mapping.
	 *
	 * @param array $font_mappings An array of font names as keys and their corresponding slugs as values.
	 * @param array $font_family   The font family array containing theme fonts.
	 * 
	 * @return array Updated font family array after mapping the font slugs.
	 */
	public function update_font_family_slugs( array $font_mappings, array $font_family ) {
		// Validate and initialize the default theme font family array.
		$theme_fonts = isset( $font_family['theme'] ) && is_array( $font_family['theme'] ) ? $font_family['theme'] : array();

		// Return the original font family array if there are no theme fonts to process or no mappings provided.
		if ( empty( $theme_fonts ) || empty( $font_mappings ) ) {
			return $font_family;
		}

		// Iterate over the theme fonts to update slugs based on the font mappings.
		foreach ( $theme_fonts as &$font ) {
			if ( isset( $font['name'] ) && isset( $font_mappings[ $font['name'] ] ) ) {
				// Update the slug for the matching font name.
				$font['slug'] = $font_mappings[ $font['name'] ];
			}
		}

		// Update the 'theme' key in the original font family array with modified theme fonts.
		$font_family['theme'] = $theme_fonts;

		// Return the updated font family array.
		return $font_family;
	}

	public function duplicate_font_family_if_same($font_families, $header_font, $body_font) {
	
		// Initialize an array to hold the updated font families
		$updated_font_families = array('theme' => array());
	
		// Check if header and body fonts are the same
		if ($header_font === $body_font) {
			// Find the index of the header font and duplicate it
			if( isset( $font_families['theme'] ) && is_array( $font_families['theme'] ) ) {
				foreach ($font_families['theme'] as $index => $font_family) {
					$font_name = isset( $font_family['name'] ) ? $font_family['name'] : '';
					if ($font_name === $header_font) {
						
						// Create a duplicate of the font family
						$duplicate_font_family = $font_family;
		
						// Update the slug for the duplicate
						// If the original slug is 'primary-body', set the duplicate slug to 'primary'
						$original_slug = $font_family['slug'];
						if ($original_slug === 'primary') {
							$duplicate_font_family['slug'] = 'primary-body';
						}

						$updated_font_families['theme'][] = $duplicate_font_family; // Duplicated font family
						break; // Exit the loop after finding and duplicating
					}
				}
			}
			return $updated_font_families;
		} else {
			return $font_families;
		}
		
	}

	/**
	 * Sync reviews from GuildQuality API and store them as testimonials.
	 *
	 * This function retrieves reviews from the GuildQuality API, maps the data to
	 * custom fields, and either updates existing testimonials or creates new ones.
	 *
	 * @return void
	 */
	public function gdi_reviews_ajax_sync_callback() {
		$minimum_rating 	= filter_input( INPUT_POST, 'minimum_rating', FILTER_SANITIZE_SPECIAL_CHARS );
		$last_sync_time 	= filter_input( INPUT_POST, 'last_sync_time', FILTER_SANITIZE_SPECIAL_CHARS );
		$selected_companies = filter_input( INPUT_POST, 'selected_companies', FILTER_SANITIZE_STRING, FILTER_REQUIRE_ARRAY );
		$page 				= filter_input( INPUT_POST, 'page', FILTER_SANITIZE_NUMBER_INT );
		$current_time 		= gmdate('Y-m-d H:i:s'); // Get the current time in UTC format
		
		$sync_reviews = $this->sync_testimonial_reviews( $minimum_rating, $last_sync_time, $selected_companies, $page, $current_time);
		if( empty( $sync_reviews ) ) {
			wp_send_json_error(array(
				'message' => 'Failed to retrieve reviews from the API.',
				'latest_sync_time' => $current_time
			));
		} else {
			$pagination = isset( $sync_reviews['pagination'] ) ? $sync_reviews['pagination'] : false;
			// Return success response
			wp_send_json_success(array(
				'message' => 'Reviews synced successfully.',
				'latest_sync_time' => $current_time,
				'pagination'       => $pagination
			));
		}
	}


	public function sync_testimonial_reviews($minimum_rating, $last_sync_time, $selected_companies, $page, $current_time ){
		
		// Base API URL
		$api_url 		= get_field('api_url', 'option');
		$api_url 		= !empty( $api_url ) ? $api_url : 'https://www.guildquality.com/company-api/v3/reviews';
		$query_args 	= array();
		
		// Check if selected companies array is provided and process the values
		$company_ids = [];
		$company_data = [];
		if (!empty($selected_companies) && is_array($selected_companies)) {
			foreach ($selected_companies as $company) {
				if (strpos($company['value'], '|') !== false) {
					// Split the string into parts
					list($brand_id, $company_id) = explode('|', $company['value']);
					// Cast to integers
					$brand_id = (int) $brand_id;
					$company_id = (int) $company_id;
				} else {
					$brand_id = '';
					$company_id = (int) $company['value'];
				}

				$company_ids[] = $company_id;
				$company_data[$company_id] = $brand_id;
			}
		}
	
		// Add company IDs to query arguments if not empty
		$query_args = [];
		if (!empty($company_ids)) {
			$query_args['filterByCompanyIds'] = implode(',', $company_ids);
		}

		if (!empty($page)) {
			$query_args['page'] = $page;
		}

		if( !empty( $query_args ) ) {
			// Build the final API URL with query arguments
			$api_url = add_query_arg($query_args, $api_url);
		}

		$bearer_token 	= get_field('bearer_token', 'option');
		$bearer_token 	= !empty( $bearer_token ) ? $bearer_token : 'TJgM9ZYe7nRSYAvs';
		$headers = array(
			'Accept'        => 'application/json',
			'Content-Type'  => 'application/json',
			'Authorization' => 'Bearer ' . $bearer_token,
		);

		$args = array(
			'headers' => $headers,
			'timeout' => 20,
		);
		
		// Fetch reviews from the API
		$review_response = wp_remote_get($api_url, $args); // phpcs:ignore

		// Check for errors in the API response
		if (is_wp_error($review_response)) {
			return false;
		}

		$review_response_body 	= wp_remote_retrieve_body($review_response);
		$review_response 		= json_decode($review_response_body, true);
		$review_data 			= isset( $review_response['data'] ) && !empty( $review_response['data'] ) ? $review_response['data'] : array();
		// Check if the response contains data
		if (empty($review_data)) {
			return false;
		}

		// Convert the minimum rating to a float
		$minimum_rating = floatval($minimum_rating);

		// After fetching the review data
		foreach ($review_data as $review) {
			$review_rating = isset( $review['rating'] ) ? floatval( $review['rating']) : '';
			
			// Check if the review rating meets the minimum rating threshold
			if ($review_rating >= $minimum_rating) {
				$this->sync_review($review, $company_data);
			}
		}

		

		$review_meta 	= isset( $review_response['meta'] ) && !empty( $review_response['meta'] ) ? $review_response['meta'] : array();
		$current_page 	= isset( $review_meta['current_page'] ) && !empty( $review_meta['current_page'] ) ? $review_meta['current_page'] : '';
		$last_page 		= isset( $review_meta['last_page'] ) && !empty( $review_meta['last_page'] ) ? $review_meta['last_page'] : '';

		if( $current_page !== $last_page ) {
			$pagination = true;
		} else {
			$pagination = false;
			update_field('field_last_review_sync_time', $current_time, 'option');
		}
		
		$response = array(
			'pagination' => $pagination
		);

		return $response;
	}

	/**
	 * Fetches the list of companies and their review summary from Guild Quality API.
	 *
	 * This function sends a request to the Guild Quality API to retrieve the review summary
	 * data for companies. It uses a Bearer token for authentication and returns the data
	 * if the request is successful. If there are errors or no data is found, it returns false.
	 *
	 * @return array|false The review summary data if successful, false otherwise.
	 */
	public function get_company_review_summary() {

		// Define the API endpoint and the Bearer token
		$api_url = 'https://www.guildquality.com/company-api/v3/review-summary';
		$bearer_token = get_field('bearer_token', 'option');

		// If no Bearer token is found in ACF options, use the default token
		$bearer_token = !empty($bearer_token) ? $bearer_token : 'TJgM9ZYe7nRSYAvs';

		// Set the request headers for the API call
		$headers = array(
			'Accept'        => 'application/json',
			'Content-Type'  => 'application/json',
			'Authorization' => 'Bearer ' . $bearer_token,
		);

		// Set the arguments for the API request
		$args = array(
			'headers' => $headers,
			'timeout' => 20, // Set a reasonable timeout for the request
		);

		// Send the request to the API
		$response = wp_remote_get($api_url, $args); // phpcs:ignore

		// Check if the request resulted in an error
		if (is_wp_error($response)) {
			return false;
		}

		// Retrieve the body of the response
		$response_body = wp_remote_retrieve_body($response);

		// Decode the JSON response
		$response_data = json_decode($response_body, true);

		$company_list = isset( $response_data['data'] ) ? $response_data['data'] : array();
		// Check if the 'data' field exists and contains valid data
		if ( !empty($company_list) ) {

			$company_list_array = array();

			// Loop through each company and populate the choices array
			foreach ( $company_list as $company ) {
				$company_id  	= isset( $company['companyId'] ) && !empty( $company['companyId'] ) ? $company['companyId'] : '';
				$company_name  	= isset( $company['companyName'] ) && !empty( $company['companyName'] ) ? $company['companyName'] : '';
				$brand_id       = $this->get_brand_post_by_company_id( $company_id );
				// Ensure the companyName and companyId exist in the data
				if ( !empty( $company_id ) && !empty( $company_name ) && !empty( $brand_id ) ) {
					$choice_value = $brand_id . '|' .$company_id;
					$company_list_array[ $choice_value ] = $company_name;
				}
			}
		}

		return $company_list_array;
	}

	/**
	 * Sync a single review by creating or updating a testimonial post.
	 *
	 * @param array $review The review data from the API.
	 * @param array $company_data The company data.
	 * @return void
	 */
	private function sync_review(array $review, array $company_data) {

		// Prepare testimonial data
		$testimonial_data = array(
			'post_title'   => !empty($review['displayName']) ? $review['displayName'] : 'Testimonial from Anonymous',
			'post_content' => !empty($review['comment']) ? $review['comment'] : '',
			'post_type'    => 'testimonial',
			'post_status'  => 'publish',
			'meta_input'   => array(
				'review_id' => !empty($review['reviewId']) ? $review['reviewId'] : '',
			)
		);

		// Check if a post with this reviewId already exists
		$existing_post = $this->get_testimonial_post_by_review_id($review['reviewId']);
		if ($existing_post) {
			// Update the existing post
			$testimonial_data['ID'] = $existing_post->ID;
			wp_update_post($testimonial_data);

			$post_id = $existing_post->ID;
		} else {
			// Create a new post
			$post_id = wp_insert_post($testimonial_data);
			if (!is_wp_error($post_id)) {
				// Add the guild-quality term to the new post
				wp_set_object_terms($post_id, 'guildquality-review', 'types');
			}
		}
		$state = isset( $review['state'] ) ? $review['state'] : '';
		// Assign state value to locations taxonomy
		if (!empty($state)) {
			$parent_term = 'us';
			if (!term_exists($parent_term, 'locations')) {
				wp_insert_term($parent_term, 'locations');
			}
			// Check if the state term exists under the parent 'us'
			if (!term_exists($state, 'locations')) {
				// Create the term as a child of 'us'
				$parent_term_id = get_term_by('name', $parent_term, 'locations')->term_id;
				wp_insert_term($state, 'locations', array('parent' => $parent_term_id));
			}
			// Assign the term to the post
			wp_set_object_terms($post_id, $state, 'locations', true);
		}

		$company_id = isset( $review['companyId'] ) && !empty($review['companyId']) ? $review['companyId'] : '';
		$brand_id   = isset( $company_data[$company_id] ) && !empty($company_data[$company_id]) ? $company_data[$company_id] : '';
		
		// Get the current associated brands from the ACF field
		$current_brands = get_field('associated_brands', $post_id);

		// Convert the current brands to an array (if it's a string) to handle it properly
		if (!empty($current_brands)) {
			$current_brands_array = explode(",", $current_brands);
		} else {
			$current_brands_array = [];
		}

		// Add the new brand_id if it's not already in the list
		if ($brand_id && !in_array($brand_id, $current_brands_array)) {
			$current_brands_array[] = $brand_id;
		}

		// Update the ACF field with the new list of brands (as a comma-separated string)
		update_field('associated_brands', implode(",", $current_brands_array), $post_id);

		$acf_fields = array(
			'testimonial_title'      => !empty($review['displayName']) ? $review['displayName'] : 'Testimonial from Anonymous',
			'customer_name'          => !empty($review['displayName']) ? $review['displayName'] : '',
			'customer_location'      => !empty($review['city']) ? $review['city'] . ', ' . (!empty($review['state']) ? $review['state'] : '') : '',
			'customer_review_date'   => !empty($review['reviewedAt']) ? gmdate('F Y', strtotime($review['reviewedAt'])) : '',
			'customer_testimonial'   => !empty($review['comment']) ? $review['comment'] : '',
			'customer_rating'        => !empty($review['rating']) ? floatval($review['rating']) : '',
			'attached_media'         => !empty($review['url']) ? array($review['url']) : array(),
		);
		
		// Loop through the fields and update them
		foreach ($acf_fields as $field_key => $value) {
			update_field($field_key, $value, $post_id);
		}
	}

	/**
	 * Retrieve a testimonial post by its review ID.
	 *
	 * @param string $review_id The review ID to search for.
	 * @return WP_Post|null The found post object or null if not found.
	 */
	private function get_testimonial_post_by_review_id($review_id) {
		$args = array(
			'post_type'      => 'testimonial',
			'meta_query'     => array( //phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
				array(
					'key'     => 'review_id', // Assuming you have a custom field to store the review ID
					'value'   => $review_id,
					'compare' => '=',
				),
			),
				'posts_per_page' => 1,
		);

		$query = new \WP_Query($args);
		return $query->have_posts() ? $query->posts[0] : null;
	}


	/**
	 * Fetches company review summaries and generates dropdown choices for the ACF field.
	 *
	 * This function populates the dropdown choices for the ACF field with company names
	 * and assigns their corresponding company IDs as the values.
	 *
	 * @param array $field The ACF field array to be modified.
	 * @return array The modified ACF field with the populated dropdown choices.
	 */
	public function gdi_get_company_lists( $field ) {
		// Get the current page from the query string
		$current_page = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_SPECIAL_CHARS );

		// Only populate choices on the GDI settings page
		if ( 'testimonial-settings' === $current_page ) {

			$company_list = $this->get_company_review_summary();

			if ( ! empty( $company_list ) ) {

				// Set the choices for the field
				$field['choices'] = $company_list;
				// Optionally, set a default value if needed
				$field['default_value'] = '';  
				$field['value'] = '';
			}
		}

		return $field;
	}

	/**
	 * Get the brand post ID by post title (company_id).
	 *
	 * @param string $company_id The value of the company_id.
	 * @return int|null The brand post ID if found, or null if not found.
	 */
	public function get_brand_post_by_company_id( $company_id ) {

		if ( empty( $company_id ) ) {
			return null; // Return null if no value is provided.
		}

		// Query arguments to get post ID by title only.
		$args = array(
			'post_type'      => 'brands',  
			'posts_per_page' => 1,         
			'post_status'    => 'any',   
			'fields'         => 'ids',
			'meta_query'     => array( //phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
				array(
					'key'     => 'gdi_company_id', 
					'value'   =>  $company_id,
					'compare' => '=',  
				),
			),
		);

		// Perform the query.
		$brand_query = new \WP_Query( $args );

		// Check if a matching post is found.
		if ( $brand_query->have_posts() ) {
			$brand_post_id = $brand_query->posts[0]; // Get the first post ID.
			wp_reset_postdata(); // Reset the query.

			return $brand_post_id; // Return the post ID.
		}

		wp_reset_postdata(); // Reset in case no posts are found.
		return null; // Return null if no matching post is found.
	}

	/**
	 * Modify the main search query to include specific post types and taxonomy filtering.
	 *
	 * @param WP_Query $query The current WP_Query instance.
	 */
	public function gdi_vip_custom_search_query( $query ) {
		// Check if this is the main query and if it's a search query.
		if ( $query->is_search() && $query->is_main_query() ) {
			// Get the search term and category from the query variables.
			$search_text 	= filter_input( INPUT_GET, 's', FILTER_SANITIZE_SPECIAL_CHARS );
			$category    	= filter_input( INPUT_GET, 'category', FILTER_SANITIZE_SPECIAL_CHARS );
			$sort_by 		= filter_input( INPUT_GET, 'sort_by', FILTER_SANITIZE_SPECIAL_CHARS );
			
			// Set the post types you want to include in the search.
			$post_types = array( 'post', 'services', 'news', 'projects', 'guides' );

			// Modify the query to include the specified post types.
			$query->set( 'post_type', $post_types );

			// If a category is selected, add it to the query.
			if ( ! empty( $category ) ) {
				$query->set( 'tax_query', array(
					array(
						'taxonomy' => 'service-type',
						'field'    => 'slug',
						'terms'    => $category,
					),
				) );
			}

			// If a search term is provided, set it.
			if ( ! empty( $search_text ) ) {
				$query->set( 's', $search_text );
			}

			// Set the order based on the sort_by parameter
			if ( $sort_by === 'oldest' ) {
				$query->set( 'order', 'ASC' ); // Ascending order
			} else {
				$query->set( 'order', 'DESC' ); //phpcs:ignore WordPressVIPMinimum.Hooks.PreGetPosts.PreGetPosts
			}

			// Set the orderby parameter to date
			$query->set( 'orderby', 'date' );
			
		}
	}
}

<?php
/**
 * The public-facing functionality of the plugin.
 *
 * Defines the plugin name, version, and two examples hooks for how to
 * enqueue the public-facing stylesheet and JavaScript.
 *
 * @package    GDI_Service_Locator
 * @subpackage GDI_Service_Locator/public
 * @author     Multidots <info@multidots.com>
 */

namespace GDI_Service_Locator\Inc;

use GDI_Service_Locator\Inc\Traits\Singleton;

/**
 * Frontend main class.
 */
class Front {


	use Singleton;

	/**
	 * The API base url for the VillaSport integration API.
	 *
	 * @since    1.0.0
	 * @access   private
	 * @var      object    $integration_api_base  Integration Base API class instance. 
	 */
	private $integration_api_base;

	/**
	 * The ID of this plugin.
	 *
	 * @since    1.0.0
	 * @access   private
	 * @var      string    $plugin_name    The ID of this plugin.
	 */
	private $plugin_name;

	/**
	 * The version of this plugin.
	 *
	 * @since    1.0.0
	 * @access   private
	 * @var      string    $version    The current version of this plugin.
	 */
	private $version;

	/**
	 * Initialize the class and set its properties.
	 *
	 * @since    1.0.0
	 */
	public function __construct() {

		$this->integration_api_base = \GDI_Service_Locator\Inc\Integration_API_Base::get_instance();

		if ( defined( 'GDI_SERVICE_LOCATOR_VERSION' ) ) {
			$this->version = GDI_SERVICE_LOCATOR_VERSION;
		} else {
			$this->version = '1.1.0';
		}
		$this->setup_front_hooks();
	}

	/**
	 * All public facing hook will be placed under this function.
	 */
	public function setup_front_hooks() {
		add_action( 'wp_enqueue_scripts', array( $this, 'enqueue_styles' ) );
		add_action( 'wp_enqueue_scripts', array( $this, 'enqueue_scripts' ) );

		add_action( 'enqueue_block_assets', array( $this, 'enqueue_editor_assets' ) );
		add_filter( 'script_loader_tag', array( $this, 'script_additional_attrs' ), 10, 2 );
		add_filter( 'should_load_separate_core_block_assets', '__return_true' );

		add_action( 'init', array( $this, 'gdi_service_locator_add_rewrite_rules' ) );
		add_action( 'query_vars', array( $this, 'gdi_service_locator_register_query_vars' ) );
		add_filter( 'template_include', array( $this, 'gdi_service_locator_template_include' ) );

		add_action( 'wp_ajax_get_zipcode_data', array( $this, 'get_zipcode_data_callback' ) );
		add_action( 'wp_ajax_nopriv_get_zipcode_data', array( $this, 'get_zipcode_data_callback' ) );

		add_filter( 'wpseo_title', array( $this, 'gdi_seo_title' ) );
		add_filter( 'wpseo_metadesc', array( $this, 'gdi_update_metadesc' ) );
        add_filter( 'wpseo_canonical', array( $this, 'gdi_update_canonical_urls' ), 98, 1 );
	}

	/**
	 * Register the stylesheets for the public-facing side of the site.
	 *
	 * @since    1.0.0
	 */
	public function enqueue_styles() {
		wp_enqueue_style( 'jquery-ui-css', GDI_SERVICE_LOCATOR_URL . 'assets/library/css/jquery-ui.css', array(), $this->version, 'all' );

		wp_enqueue_style( 'gdi-service-locator-front', GDI_SERVICE_LOCATOR_URL . 'assets/build/main.css', array(), time(), 'all' );
	}

	/**
	 * Register the JavaScript for the public-facing side of the site.
	 *
	 * @since    1.0.0
	 */
	public function enqueue_scripts() {

		wp_enqueue_script( 'jquery-ui', GDI_SERVICE_LOCATOR_URL . 'assets/library/js/jquery-ui.min.js', array('jquery'), $this->version, false );

		wp_enqueue_script( 'jquery-validate-js', GDI_SERVICE_LOCATOR_URL . 'assets/library/js/jquery.validate.min.js', array('jquery'), $this->version, false );

		wp_enqueue_script( 'gdi-service-locator', GDI_SERVICE_LOCATOR_URL . 'assets/build/main.js', array( 'jquery', 'jquery-validate-js', 'jquery-ui' ), time(), false );

		wp_localize_script(
			'gdi-service-locator',
			'serviceLocatorConfig',
			array(
				'ajaxUrl'    => admin_url( 'admin-ajax.php' ),
				'ajax_nonce' => wp_create_nonce( 'ajax_nonce' ),
				'baseUrl' 	 => untrailingslashit( esc_url(home_url()) ),
				'serviceType' 		 => $this->get_all_service_type_terms()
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
		// Change block Priority to head.
		$blocks = \WP_Block_Type_Registry::get_instance()->get_all_registered();
		foreach ( $blocks as $block ) {
			if ( has_block( $block->name ) ) {
				wp_enqueue_style( $block->style );
			}
		}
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
	 * Adds custom rewrite rules for custom URL structure.
	 *
	 * @return void
	 */
	public function gdi_service_locator_add_rewrite_rules() {
		add_rewrite_rule(
			'^(us|can)/([a-zA-Z0-9-]+)/([a-zA-Z0-9%\- ]+)/?$',
			'index.php?country=$matches[1]&state=$matches[2]&city=$matches[3]',
			'top'
		);
	}
	
	

	/**
	 * Registers custom query variables.
	 *
	 * @param array $vars Existing query variables.
	 * @return array Modified query variables with custom variables added.
	 */
	public function gdi_service_locator_register_query_vars( $vars ) {
		$vars[] = 'country';
		$vars[] = 'state';
		$vars[] = 'city';
		return $vars;
	}

	/**
	 * includes to a custom template if specific query variables are set.
	 *
	 * @return void
	 */
	public function gdi_service_locator_template_include($template) {
		// Use wp_unslash to unslash data if it is slashed (ensure it's safe).
		$country            = sanitize_text_field( wp_unslash( get_query_var('country') ) );
		$state              = sanitize_text_field( wp_unslash( get_query_var('state') ) );
		$city               = urldecode( get_query_var( 'city' ) );
		$service_type   = filter_input( INPUT_GET, 'service-type', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
		$zipcode            = filter_input( INPUT_GET, 'zipcode', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
	
		// Check if all query variables are set and non-empty
		if ( ! empty( $country ) && ! empty( $state ) && ! empty( $city ) && ! empty( $zipcode ) && ! empty( $service_type ) ) {
	
			// Load the custom template from the plugin
			$service_locator_template = GDI_SERVICE_LOCATOR_DIR . 'inc/template/service-locator-template.php';
			// Check if the template file exists before including
			if ( file_exists( $service_locator_template ) ) {

				return $service_locator_template;
			}
		}
	
		// Return null or the default template path if the conditions are not met
		return $template; // This will ensure default template is used when no custom template is set
	}
	


	/**
	 * Generate HTML for corporate information based on service_type_id, zipcode, country and state.
	 *
	 * @param object $service_type_id The service type object.
	 * @param string $zipcode The zipcode to filter by.
	 * @param string $country The country to filter by.
	 * @param string $state   The state to filter by.
	 */
	public function generate_corp_info_html( $service_type_term, $zipcode, $country, $state ) {
		$service_type_id   = isset( $service_type_term->term_id ) ? $service_type_term->term_id : '';
		$service_type_name   = isset( $service_type_term->name ) ? $service_type_term->name : '';
		// Get area information based on the service and zipcode.
		$area_info = $this->integration_api_base->get_svr_area_info( $service_type_id, $service_type_name, $zipcode, $country );

		// Start output buffering to capture HTML output.
		ob_start();

		// Initialize an array to hold brand IDs.
		$brand_ids = [];

		// Check if area information is not empty and is an array.
		if ( ! empty( $area_info ) && is_array( $area_info ) ) {
			$hide_telephone 	= get_field( 'hide_telephone_button', 'option' );
			$hide_get_a_quote 	= get_field( 'hide_get_a_quote_button', 'option' );
			$hide_review 		= get_field( 'hide_review_section', 'option' );
			$hide_visit_website = get_field( 'hide_visit_website_button', 'option' );

			$svc_area_count = count($area_info);
			if( 1 === $svc_area_count ) {
				$class = ' has-column-1';
			} elseif( 2 === $svc_area_count ) {
				$class = ' has-column-2';
			} else {
				$class = ' has-column-3';
			} ?>

			<div class="service-locator-results">
				<div class="container">
					<div class="items<?php echo esc_attr( $class ); ?>"> <?php
						// Loop through each corporate ID.
						foreach ( $area_info as $corp_id ) {
							// Get corporate information based on corporate ID.
							$corp_info = $this->integration_api_base->get_corp_info( $corp_id );
			
							// Check if corporate information is not empty and is an array.
							if ( ! empty( $corp_info ) && is_array( $corp_info ) ) {
								$locations 			= isset( $corp_info['Locations'] ) && !empty( $corp_info['Locations'] ) ? $corp_info['Locations'] : array();
								$company 			= isset( $corp_info['Company'] ) && !empty( $corp_info['Company'] ) ? $corp_info['Company'] : array();
								$company_caption 	= isset( $company['Caption'] ) && !empty( $company['Caption'] ) ? $company['Caption'] : '';
								$brand_id 			= $this->get_brand_post_by_company_caption($company_caption);

								if( !empty( $locations ) && is_array( $locations ) ) {
									// Loop through each location.
									foreach ( $locations as $location ) {

										$primary_phone = ( isset( $location['Phones'][0]['Phone'] ) && ! empty( $location['Phones'] ) ) ? $location['Phones'][0]['Phone'] : '';

										$website = ( isset( $location['Socials'][0]['NetworkUri'] ) && ! empty( $location['Socials'] ) ) ? $location['Socials'][0]['NetworkUri'] : '';

										// Get the title in English.
										$title_eng = ( isset( $location['Title']['eng']['d'] ) && ! empty( $location['Title']['eng']['d'] ) ) ? $location['Title']['eng']['d'] : 'N/A';
		
										// Check if the post exists and then get the post ID
										if ( $brand_id ) {											
											$company_image_url 	=  get_field( 'brand_logo', $brand_id );
											$company_image_url 	= !empty( $company_image_url ) ? $company_image_url : GDI_SERVICE_LOCATOR_URL . 'assets/library/images/placeholder-image.png';
											$get_quote_button 	=  get_field( 'get_quote_button', $brand_id );
											$get_quote_iframe 	=  get_field( 'get_quote_iframe', $brand_id );

										
											$get_quote_url 	   	=  get_field( 'get_quote_url', $brand_id );
											$brand_ids[] 		= $brand_id; // Collect brand Term ID
										}
										$review_id = $this->get_latest_testimonial_by_brand( $service_type_id, $brand_id, $state );

										?>
										<div class="item">
											<div class="item-wrap">
												<div class="logo">
													<img src="<?php echo esc_url( $company_image_url ); ?>" alt="<?php echo esc_attr( $title_eng ); ?>" width="282" height="131" decoding="async" loading="lazy" >
												</div>
												<div class="title">
													<h2><?php echo esc_html( $title_eng ); ?></h2>
												</div>
												<div class="wp-block-buttons ">
													<?php if ( !$hide_telephone ) : ?>
														<div class="wp-block-button btn call-btn">
															<p class="wp-block-button__link">
															<a href="tel:<?php echo esc_attr( $primary_phone ); ?>"><?php echo esc_html( $primary_phone ); ?></a>
															</p>
														</div>
													<?php endif; ?>
													<?php if ( !$hide_get_a_quote ) : ?>
														<div class="wp-block-button is-style-quote btn quote-btn">
															<p class="wp-block-button__link">
																<?php if( 'iframe' === $get_quote_button ) { ?>
																	<a href="" class="view-quote-popup" target="_blank"><?php esc_html_e( 'Get A Quote', 'great-day-improvements' ); ?></a>
																<?php } else { ?>
																	<a href="<?php echo esc_url( $get_quote_url ); ?>" target="_blank"><?php esc_html_e( 'Get A Quote', 'great-day-improvements' ); ?></a>
																<?php } ?>
															</p>
														</div>
														<?php if( 'iframe' === $get_quote_button ) : ?>
															<div class="popup-service-locator-quote">
																<?php 
																$lob_id = get_field('select_lobs', "term_{$service_type_id}"); // Get ACF field value.
																if ($lob_id) {
																	$lob_specifier = get_field('lob_specifier', 'lob_' . absint($lob_id)); // Get the lob_specifier value.

																	// Ensure that $lob_specifier is valid before using it in the iframe src.
																	if ($lob_specifier && $get_quote_iframe) {
																		$allowed_html = $this->get_allowed_html();
																		$updated_iframe = preg_replace('/(lob=)([^\&]*)/', '${1}' . $lob_specifier, $get_quote_iframe);
																		echo wp_kses($updated_iframe, $allowed_html );
																	}
																}?>
															</div>
														<?php endif; ?>
													<?php endif; ?>
												</div>
												<?php 
												if( !empty( $review_id ) && !$hide_review ) {
													$customer_name      = get_field( 'customer_name', $review_id );
													$customer_location  = get_field( 'customer_location', $review_id  );
													$customer_review    = get_field( 'customer_testimonial', $review_id  );
													$customer_rating    = get_field( 'customer_rating', $review_id  );
												?>
													<div class="testimonials-item">
														<div class="testimonials-content">
															<!-- Star Rating (Only show ratings if they exist) -->
															<?php if ( $customer_rating ) : ?>
																<div class="star_rating">
																	<span class="stars-container stars-<?php echo esc_attr( ($customer_rating * 100 / 5) ); ?>">★★★★★</span>
																</div>
															<?php endif; ?>

															<!-- Testimonial Description -->
															<?php if ( $customer_review ) : ?>
															<p class="description"><?php echo esc_html( $customer_review ); ?></p>
															<?php endif; ?>

															<!-- Author Information -->
															<?php if ( $customer_name ) : ?>
															<span class="author"><?php echo esc_html( $customer_name ); ?></span>
															<?php endif; ?>

															<?php if ( $customer_location ) : ?>
															<span class="author-desc"><?php echo esc_html( $customer_location ); ?></span>
															<?php endif; ?>
														</div>
													</div> <?php
												} 
												if ( !$hide_visit_website ) : ?>
												<div class="wp-block-buttons">
													<div class="wp-block-button is-style-outline btn website-btn">
														<p class="wp-block-button__link">
														<a href="<?php echo esc_url( $website ); ?>" target="_blank"><?php esc_html_e( 'Visit Website', 'great-day-improvements' ); ?></a>
														</p>
													</div>
												</div>
												<?php endif; ?>
											</div>
										</div>
										<?php
									}			
								}
							}
						} ?>

					</div>
				</div>
			</div> <?php
		}

		// Capture the output and clean the buffer.
		$html_output = ob_get_clean();

		// Return the generated HTML and the array of brand IDs.
		return [
			'html' => $html_output,
			'brand_ids' => $brand_ids,
		];
	}

	/**
	 * Retrieves all terms from the 'service_type' custom taxonomy.
	 * 
	 * This function returns an associative array where the key is the term slug 
	 * and the value is the term title. It retrieves all terms, regardless of whether
	 * they have posts assigned to them or not.
	 *
	 * @return array Associative array of term slugs and titles from the 'service_type' taxonomy.
	 */
	public function get_all_service_type_terms() {
		// Initialize the array to store the terms.
		$service_type_terms = array();

		$terms = $this->get_cached_service_type_terms(false);
		
		// Check if terms were returned and process them.
		if ( !empty( $terms ) && is_array( $terms ) ) {
			foreach ( $terms as $term ) {
				$service_type_terms[ $term->slug ] = $term->name;
			}
		}

		return $service_type_terms;
	}


	/**
	 * Retrieve cached service type terms, optionally filtering by popularity.
	 *
	 * This function retrieves terms from the `service-type` taxonomy, either all terms
	 * or only those marked as popular. Popular terms are ordered by the `order_number`
	 * meta value, with a fallback to date sorting if no order number is set.
	 * 
	 * @param bool $is_popular Optional. Whether to retrieve only popular service types. Default false.
	 * @return array|WP_Error Array of terms or WP_Error on failure.
	 */
	public function get_cached_service_type_terms($is_popular = false) {
		// Generate a unique transient key based on the popularity filter.
		$transient_key = $is_popular ? 'gdi_popular_service_type' : 'gdi_all_service_type';

		// Attempt to retrieve terms from the transient cache.
		$terms = get_transient($transient_key);

		// If no cached terms are found or the user is logged in, fetch fresh data.
		if (false === $terms || is_user_logged_in()) {
			$taxonomy = 'service-type';

			// Set arguments for fetching terms.
			$args = [
				'taxonomy'   => $taxonomy,
				'hide_empty' => false, // Include terms without posts.
			];

			// Modify query for popular terms.
			if ($is_popular) {
				$args['meta_query'] = [ // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
					[
						'key'     => 'popular_service_type',
						'value'   => '1',
						'compare' => '=', // Only fetch terms marked as popular.
					],
				];
				$args['meta_key'] = 'order_number'; // phpcs:ignore
				$args['orderby']  = 'meta_value_num';
				$args['order']    = 'ASC'; // Ascending order.
			} else {
				$args['orderby'] = 'name'; // Default sort by name for non-popular terms.
				$args['order']   = 'ASC';
			}
			
			// Fetch terms from the database.
			$terms = get_terms($args);

			// Validate the result before caching.
			if (!is_wp_error($terms) && !empty($terms)) {
				// Cache the terms for 30 minutes to reduce database queries.
				set_transient($transient_key, $terms, 30 * MINUTE_IN_SECONDS);
			}
		}

		// Return the retrieved or cached terms.
		return $terms;
	}

	/**
	 * Get allowed tags including script tag
	 *
	 * @return array
	 */
	public function get_allowed_html() {
		$allowed_html = wp_kses_allowed_html( 'post' );
		$allowed_html['img']['srcset'] = 1;
		$script_tag   = array(
			'iframe'   => array(
				'src'             => true,
				'id'              => true,
				'title'           => true,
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
			'form'     => array(
				'action'  => true,
				'method'  => true,
				'class'   => true,
				'role'    => true,
				'style'   => true,
				'id'      => true,
				'name'    => true,
				'enctype' => true,
			),
			'label'    => array(
				'class' => true,
				'for'   => true,
				'style' => true,
			),
			'div'      => array(
				'class' => true,
				'id'    => true,
				'style' => true,
			),
			'input'    => array(
				'type'        => true,
				'placeholder' => true,
				'name'        => true,
				'class'       => true,
				'value'       => true,
				'id'          => true,
				'style'       => true,
			),
			'button'   => array(
				'type'       => true,
				'class'      => true,
				'aria-label' => true,
				'id'         => true,
				'style'      => true,
				'value'      => true,
				'name'       => true,
			),
			'form'     => array(
				'action'  => true,
				'method'  => true,
				'class'   => true,
				'role'    => true,
				'style'   => true,
				'id'      => true,
				'name'    => true,
				'enctype' => true,
			),
			'label'    => array(
				'class' => true,
				'for'   => true,
				'style' => true,
			),
			'div'      => array(
				'class' => true,
				'id'    => true,
				'style' => true,
			),
			'input'    => array(
				'type'        => true,
				'placeholder' => true,
				'name'        => true,
				'class'       => true,
				'value'       => true,
				'id'          => true,
				'style'       => true,
			),
			'button'   => array(
				'type'       => true,
				'class'      => true,
				'aria-label' => true,
				'id'         => true,
				'style'      => true,
				'value'      => true,
				'name'       => true,
			),
			'ul'       => array(
				'id'    => true,
				'class' => true,
				'role'  => true,
			),
			'li'       => array(
				'class' => true,
				'role'  => true,
			),
			'li'       => array(
				'class' => true,
			),
			'br'       => array(),
			'a'        => array(
				'href'           => true,
				'class'          => true,
				'rel'            => true,
				'style'          => true,
				'target'         => true,
				'aria-label'     => true,
				'data-form-link' => true,
			),
			'img'      => array(
				'loading'  => true,
				'decoding' => true,
				'width'    => true,
				'height'   => true,
				'src'      => true,
				'class'    => true,
				'alt'      => true,
				'style'    => true,
				'srcset'   => true,
				'sizes'    => true,
			),
			'span'     => array(
				'class'     => true,
				'data-href' => true,
			),
			'nav'      => array(
				'class'      => true,
				'role'       => true,
				'aria-label' => true,
			),
			'p'        => array( 'class' => true ),
			'h2'       => array(
				'class'           => true,
				'role'            => true,
				'aria-multiline'  => true,
				'aria-label'      => true,
				'aria-readonly'   => true,
				'contenteditable' => true,
				'style'           => true,
			),
			'h5'       => array(
				'class' => true,
			),
			'h4'       => array(
				'class' => true,
			),
			'h3'       => array(
				'class' => true,
			),
			'fieldset' => array(
				'class' => true,
			),
			'legend'   => array(
				'class' => true,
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
	 * Callback to get data based on the provided ZIP code.
	 */
	public function get_zipcode_data_callback() {
		// Verify the AJAX nonce for security.
		// check_ajax_referer( 'ajax_nonce', 'nonce' );

		// Sanitize and retrieve the ZIP code from the POST request.
		$zipcode = filter_input( INPUT_POST, 'zipcode', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
		
		if ( empty( $zipcode ) ) {
			wp_send_json_error( __( 'ZIP code is required.', 'gdi-service-locator' ) );
			return;
		}

		global $wpdb;

		// Use a prepared statement to prevent SQL injection.
		$table_name = $wpdb->base_prefix . 'zipcode_data';
		$query      = $wpdb->prepare(
			"SELECT city, state, county FROM {$table_name} WHERE zipcode = %s LIMIT 1", // phpcs:ignore
			$zipcode
		); 

		$result = $wpdb->get_row( $query, ARRAY_A ); // phpcs:ignore

		if ( ! $result ) {
			wp_send_json_error( __( 'No data found for the provided ZIP code.', 'gdi-service-locator' ) );
			return;
		}

		// Return the result as a JSON response.
		wp_send_json_success( $result );
	}

/**
	 * Generate the HTML for a dynamic hero banner with service locator form.
	 *
	 * This function generates a hero banner section with a background image and a service locator form
	 * that includes city, service type, and zip code inputs. It pulls data from custom fields and ACF
	 * options for dynamic content. If no banner image is found, a default image is used.
	 *
	 * @param string $city               The name of the city to be displayed in the hero banner.
	 * @param object $service_type_term  The selected service type term object containing the service type details.
	 * @param string $zipcode            The zip code to pre-fill the zip code input field in the service locator form.
	 */
	public function get_dynamic_hero_banner_html( $city, $service_type_term, $zipcode ) {

		// Retrieve the service banner image associated with the selected service type
		$service_banner_image = get_field( 'service_banner_image', $service_type_term );
		$service_type_title   = isset( $service_type_term->name ) ? $service_type_term->name : '';
		$service_type_slug    = isset( $service_type_term->slug ) ? $service_type_term->slug : '';

		// Set a default banner image if no image is available
		if ( empty( $service_banner_image ) ) {
			$service_banner_image = GDI_SERVICE_LOCATOR_URL . 'assets/library/images/home-banner.jpg';
		}

		// Retrieve the hero banner description from ACF options
		$section_desc = get_field( 'hero_banner_description_text', 'option' );
		$section_desc = ! empty( $section_desc ) ? $section_desc : 'From Great Day Improvements';

		// Check whether the description should be hidden based on ACF options
		$hide_desc = get_field( 'hide_hero_banner_description', 'option' );

		?>
		<div class="hero-banner-section show-overlay show-service-locator service-locator-hero-banner" style="background-image: url('<?php echo esc_url( $service_banner_image ); ?>');">
			<div class="container">
				<div class="hero-banner-inner">
					<h1 class="section-heading">
						<?php 
						if( !empty( $city ) ): ?>
							<span class="city"><?php echo esc_html( $city ); ?></span>
						<?php endif;
						if( !empty( $service_type_title ) ): ?>
							<span class="line-of-business"><?php echo esc_html( $service_type_title ); ?></span>
						<?php endif; ?>
					</h1> <?php 
					if( !empty( $section_desc ) && !$hide_desc ): ?>
						<p class="section-desc"><?php echo wp_kses_post( $section_desc ); ?></p>
					<?php endif; ?>
					<div class="service-locator-wrap">
						<form class="service-locator-form" action="<?php echo esc_url( home_url( '/' ) ); ?>" method="post" autocomplete="off">
							<div class="fields-wrap">
								<div class="field f-service_type">
									<input
										type="text"
										id="service_type"
										class="service-locator-service-type"
										name="service_type"
										service-type="<?php echo esc_attr( $service_type_slug ); ?>"
										placeholder="<?php esc_attr_e( 'Service Type', 'gdi-service-locator' ); ?>"
										value="<?php echo esc_attr( $service_type_title ); ?>"
									>
								</div>
								<div class="field f-zip_code">
									<input
										type="text"
										name="zip_code"
										class="service-locator-zip-code"
										id="zip_code"
										placeholder="<?php esc_attr_e( 'Zip Code', 'gdi-service-locator' ); ?>"
										value="<?php echo esc_attr( $zipcode ); ?>"
										required
									>
								</div>
								<button type="submit"><?php esc_html_e( 'Search', 'gdi-service-locator' ); ?></button>
							</div>
							<input type="hidden" name="action" value="gdi_search_form_details">
							<div class="service-locator-error-message"></div>
						</form>
					</div>
				</div>
			</div>
		</div>
		<?php
	}

	/**
	 * Outputs the "How to Guide" HTML section.
	 *
	 * This function fetches and displays a list of guides based on the specified line of business
	 * and associated brand taxonomy terms. It includes options for customizing the number of guides,
	 * heading text, and a button linking to additional guides.
	 *
	 * @param integer $service_type_id The service type term id.
	 * @param array  $brand_ids        Array of brand taxonomy term IDs for filtering guides.
	 * @param string $state The state.
	 */
	public function get_how_to_guide_html( $service_type_id, $brand_ids, $state ) {
		// Retrieve settings from ACF options or set defaults.
		$hide_button         = get_field( 'hide_get_more_guides_button', 'option' );
		$get_more_guides_url = get_field( 'get_more_guides_button_url', 'option' );
		$guide_limit         = get_field( 'number_of_guides_to_display', 'option' );
		$heading             = get_field( 'how_to_guide_heading_text', 'option' );
	
		// Set defaults if ACF values are not provided.
		$guide_limit = ! empty( $guide_limit ) ? absint( $guide_limit ) : 2;
		$get_more_guides_url = ! empty( $get_more_guides_url ) ? $get_more_guides_url : '#';
		$heading = ! empty( $heading ) ? $heading : 'Great Day Improvements';
	
		?>
		<div class="service-locator-footer-top has_bg_color">
			<div class="service-locator-footer-top-inner">
				<div class="container">
	
					<?php if ( ! empty( $heading ) ) : ?>
						<div class="service-locator-footer-top-title">
							<div class="section-heading">
								<?php echo wp_kses_post($heading); ?>
							</div>
						</div>
					<?php endif; ?>
	
					<?php
					// Generate a unique transient key based on the brand IDs and LOB.
					$transient_key = 'gdi_all_guides_' . md5( maybe_serialize( $brand_ids ) . $state );
	
					// Check if cached guides exist; fetch if not or if the user is logged in.
					$guides = get_transient( $transient_key );
	
					if ( false === $guides || is_user_logged_in() ) {
						// Build query arguments to fetch guides.
						$base_args = [
							'post_type'              => 'guides',
							'posts_per_page'         => $guide_limit,
							'post_status'            => 'publish',
							'no_found_rows'          => true, // Optimize query by skipping pagination.
							'update_post_term_cache' => false, // Disable term cache updates.
							'update_post_meta_cache' => false, // Disable meta cache updates.
							'orderby'                => 'date', // Order by the post date.
							'order'                  => 'DESC', // Get the latest posts first (descending).
						];

						// Meta query to filter testimonials by associated brands.
						if ( ! empty( $brand_ids ) && is_array( $brand_ids ) ) {
							$meta_query = array('relation' => 'OR');
							foreach ( $brand_ids as $brand_id ) {
								$meta_query[] = array(
									'key'     => 'associated_brands',
									'value'   => ':"' . esc_sql( $brand_id ) . '"', // Escape the brand ID for SQL safety
									'compare' => 'LIKE',
								);
							}
						}
						
					
						// Tax query to filter by service type and location.
						$tax_query = array( 'relation' => 'AND' );
					
						if ( ! empty( $service_type_id ) ) {
							$tax_query[] = array( 
								'taxonomy' => 'service-type',
								'field'    => 'term_id',
								'terms'    => $service_type_id,
							);
						}
					
						if ( ! empty( $state ) ) {
							$tax_query[] = array( 
								'taxonomy' => 'locations',
								'field'    => 'slug',
								'terms'    => sanitize_text_field( $state ),
							);
						}
					
						// Fallback 1: Query by brand AND service_type AND location.
						$args = $base_args;
						if ( ! empty( $meta_query ) ) {
							$args['meta_query'] = $meta_query; // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
						}
						if ( ! empty( $tax_query ) ) {
							$args['tax_query'] = $tax_query; // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query
						}

		
						// Perform the query.
						$guides = new \WP_Query( $args );
	
						// Cache the results for 30 minutes.
						set_transient( $transient_key, $guides, 30 * MINUTE_IN_SECONDS );

						// If no guides are found with locations, try querying with just the state filter.
						if ( ! $guides->have_posts() ) {
							// Fallback 2: Query by brand only.
							$args = $base_args;
							unset( $args['tax_query'] );
							if ( ! empty( $meta_query ) ) { 
								$args['meta_query'] = $meta_query; // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
							}
							$guides = new \WP_Query( $args );

							// Cache the results for 30 minutes.
							set_transient( $transient_key, $guides, 30 * MINUTE_IN_SECONDS );

							if( ! $guides->have_posts() ) {
								// Fallback 3: Query by service_type OR location.
								$args = $base_args;
								unset( $args['meta_query'] );
								$args['tax_query'] = array( 'relation' => 'OR' ); // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query
							
								if ( ! empty( $service_type_id ) ) {
									$args['tax_query'][] = array( // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query
										'taxonomy' => 'service-type',
										'field'    => 'term_id',
										'terms'    => $service_type_id,
									);
								}
							
								if ( ! empty( $state ) ) {
									$args['tax_query'][] = array( // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query
										'taxonomy' => 'locations',
										'field'    => 'slug',
										'terms'    => $state,
									);
								}

								$guides = new \WP_Query( $args );

								// Cache the results for 30 minutes.
								set_transient( $transient_key, $guides, 30 * MINUTE_IN_SECONDS );

								if( ! $guides->have_posts() ) { 
																		

									$args = $base_args;
									unset( $args['meta_query'] );
									unset( $args['tax_query'] );
									$guides = new \WP_Query( $args );
									// Cache the results for 30 minutes.
									set_transient( $transient_key, $guides, 30 * MINUTE_IN_SECONDS );
								}
							}
						}
					}
	
					// Display guides if found.
					if ( $guides->have_posts() ) : ?>
						<div class="items">
							<?php
							while ( $guides->have_posts() ) :
								$guides->the_post();
	
								// Get the featured image or use a placeholder.
								$feature_image_url = has_post_thumbnail() ? get_the_post_thumbnail_url( get_the_ID(), 'medium' ) : GDI_SERVICE_LOCATOR_URL . 'assets/library/images/placeholder-image.png';
								?>
								<div class="item">
									<div class="item-image">
										<img 
											decoding="async" 
											loading="lazy" 
											width="249" 
											height="249" 
											src="<?php echo esc_url( $feature_image_url ); ?>" 
											alt="<?php echo esc_attr( get_the_title() ); ?>"
										>
									</div>
									<div class="item-content">
										<h3>
											<a href="<?php echo esc_url( get_permalink() ); ?>">
												<?php echo esc_html( get_the_title() ); ?>
											</a>
										</h3>
										<p class="arrow-link">
											<a href="<?php echo esc_url( get_permalink() ); ?>">
												<?php esc_html_e( 'Learn More', 'great-day-improvements' ); ?>
											</a>
										</p>
									</div>
								</div>
							<?php endwhile; ?>
							<?php wp_reset_postdata(); // Reset global post data. ?>
						</div>
						<?php if ( ! $hide_button && ! empty( $get_more_guides_url ) ) : ?>
							<div class="wp-block-buttons more-btn">
								<div class="wp-block-button is-style-outline">
									<p class="wp-block-button__link">
										<a href="<?php echo esc_url( $get_more_guides_url ); ?>">
											<?php esc_html_e( 'Get More Guides', 'great-day-improvements' ); ?>
										</a>
									</p>
								</div>
							</div>
						<?php endif; ?>
					<?php endif; ?>
				</div>
			</div>
		</div>
		<?php
	}

	/**
	 * Get the term of a taxonomy term with a matching ACF field value.
	 *
	 * @param string $service The value to match with the lob_specifier ACF field.
	 * @return array|null The term if a match is found, or null if no match.
	 */
	public function get_lob_term_by_specifier( $service ) {
		if ( empty( $service ) || ! is_string( $service ) ) {
			return null; // Return null if the input is invalid.
		}

		// Get all terms in the 'lob' taxonomy.
		$lob_terms = get_terms( array(
			'taxonomy'   => 'lob',
			'hide_empty' => false, // Include all terms, even those without posts.
		) );

		// Ensure terms are available.
		if ( is_wp_error( $lob_terms ) || empty( $lob_terms ) ) {
			return null; // Return null if there are no terms or an error occurs.
		}

		// Loop through terms to find a match.
		foreach ( $lob_terms as $term ) {
			$lob_specifier = get_field( 'lob_specifier', "lob_{$term->term_id}" ); // Get ACF field value.
			if ( $lob_specifier && $lob_specifier === $service ) {
				return $term; // Return the matching term ID.
			}
		}

		return null; // Return null if no match is found.
	}

	/**
	 * Get the brand post ID by post title (company_caption).
	 *
	 * @param string $company_caption The value of the company_caption.
	 * @return int|null The brand post ID if found, or null if not found.
	 */
	public function get_brand_post_by_company_caption( $company_caption ) {
		if ( empty( $company_caption ) ) {
			return null; // Return null if no value is provided.
		}

		$converted_caption = strtolower( str_replace( ' ', '_', $company_caption ) );
		$transient_key = 'gdi_get_brand_' . $converted_caption;

		$brand_query = get_transient( $transient_key );

		if ( false === $brand_query || is_user_logged_in() ) {

			// Query arguments to get post ID by title only.
			$args = array(
				'post_type'      => 'brands',  // Custom post type.
				'posts_per_page' => 1,         // Get only one matching post.
				'post_status'    => 'any',     // Include any status.
				'fields'         => 'ids',     // Only return post IDs.
				'title'          => $company_caption,
			);

			// Perform the query.
			$brand_query = new \WP_Query( $args );
			set_transient( $transient_key, $brand_query, 30 * MINUTE_IN_SECONDS ); // Cache for 30 minutes.
		}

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
	 * Outputs the HTML for the "No Results" section of the Service Locator.
	 *
	 * This function generates the HTML structure for when no results are found in the service locator,
	 * including displaying a custom icon, a no-result message, and an optional "Schedule a Call" button.
	 * Additionally, it handles the display of a slider with brand information if available.
	 *
	 * @param int $service_id The service ID to customize the display based on the service.
	 */
	public function service_locator_no_results_html( $service_id ) {

		$service = get_term($service_id, 'service-type');
		if (!is_wp_error($service)) {
			$service_name = isset($service->name) ? strtolower($service->name) : 'window';
		}

		// Retrieve the settings for the "No Results" message and other elements from ACF options.
		$gdi_no_results_settings = get_field( 'gdi_no_results_settings', 'option' );

		// Fetch the No Result icon image URL and fallback to default if not set.
		$no_result_icon_image_array = isset( $gdi_no_results_settings['no_result_icon_image'] ) && ! empty( $gdi_no_results_settings['no_result_icon_image'] ) ? $gdi_no_results_settings['no_result_icon_image'] : array();
		$no_result_icon_url = isset( $no_result_icon_image_array['url'] ) && ! empty( $no_result_icon_image_array['url'] ) ? $no_result_icon_image_array['url'] : GDI_SERVICE_LOCATOR_URL . 'assets/library/images/no-result.png';
		$no_result_icon_alt = isset( $no_result_icon_image_array['alt'] ) && ! empty( $no_result_icon_image_array['alt'] ) ? $no_result_icon_image_array['alt'] : 'No Result Icon';

		// Retrieve the custom message for no results, or use a fallback.
		$no_result_message_text = isset( $gdi_no_results_settings['no_result_message_text'] ) && ! empty( $gdi_no_results_settings['no_result_message_text'] )  ? str_replace('{}', esc_html($service_name), $gdi_no_results_settings['no_result_message_text']) : 'No Results for ' . esc_html($service_name);

		// Fetch the "Call Now" button details if set in the ACF field, with a fallback.
		$call_now_button_array = isset( $gdi_no_results_settings['call_now_button_url'] ) && ! empty( $gdi_no_results_settings['call_now_button_url'] ) ? $gdi_no_results_settings['call_now_button_url'] : array();
		$call_now_button_title = isset( $call_now_button_array['title'] ) && ! empty( $call_now_button_array['title'] ) ? $call_now_button_array['title'] : 'Schedule a Call Now';
		$call_now_button_url = isset( $call_now_button_array['url'] ) && ! empty( $call_now_button_array['url'] ) ? $call_now_button_array['url'] : '#';
		$call_now_button_target = isset( $call_now_button_array['target'] ) && ! empty( $call_now_button_array['target'] ) ? $call_now_button_array['target'] : '';

		// Number of brands to display in the slider (with a fallback value).
		$number_of_brands = isset( $gdi_no_results_settings['number_of_brands_to_display_in_the_slider'] ) && ! empty( $gdi_no_results_settings['number_of_brands_to_display_in_the_slider'] ) ? $gdi_no_results_settings['number_of_brands_to_display_in_the_slider'] : 4;

		// Define the allowed HTML tags for the no-result message text.
		$allowed_html = $this->get_allowed_html();

		// Output the No Results section HTML structure.
		?>
		<div class="service-locator-no-results">
			<div class="container">
				<div class="no-results-content">
					<!-- No Result Icon Image -->
					<img src="<?php echo esc_url( $no_result_icon_url ); ?>" alt="<?php echo esc_attr( $no_result_icon_alt ); ?>" width="91" height="91" loading="lazy">
					
					<!-- No Result Message Text -->
					<div class="no-results-text">
						<?php echo wp_kses( $no_result_message_text, $allowed_html ); ?>
					</div>
					
					<!-- Call Now Button -->
					<div class="btn">
					<div class="wp-block-buttons">
						<div class="wp-block-button is-style-quote">
							<p class="wp-block-button__link schedule_call_btn">
								<a href="<?php echo esc_url( $call_now_button_url ); ?>"
								<?php echo ! empty( $call_now_button_target ) ? 'target="' . esc_attr( $call_now_button_target ) . '"' : ''; ?>>
									<?php echo esc_html( $call_now_button_title ); ?>
								</a>
							</p>
						</div>
					</div>
					</div>
				</div>
			</div>
		</div>

		<?php
		// Generate a unique transient key for the brands list cache.
		$transient_key = 'gdi_all_brands';

		// Check if the brands list is already cached. If not, or if the user is logged in, fetch the brands.
		$brands = get_transient( $transient_key );

		if ( false === $brands || is_user_logged_in() ) {
			// Query arguments to fetch the latest brands.
			$args = [
				'post_type'      => 'brands',  // Custom post type for brands.
				'posts_per_page' => $number_of_brands,  // Limit number of brands.
				'post_status'    => 'publish',  // Only published brands.
				'no_found_rows'  => true,  // Skip pagination for performance.
				'orderby'        => 'date',  // Order by post date.
				'order'          => 'DESC',  // Get the most recent brands.
			];
			// Initialize the tax_query array
			$tax_query = [];

			// Check if service_id is not empty and add to tax_query
			if ( ! empty( $service_id ) ) {
				$tax_query[] = array(
					'taxonomy' => 'service-type',
					'field'    => 'term_id',
					'terms'    => $service_id,
				);
			}
			// If tax_query is not empty, add it to the main args
			if ( ! empty( $tax_query ) ) {    
				$args['tax_query'] = $tax_query; // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query
			}

			// Perform the query to fetch brands.
			$brands = new \WP_Query( $args );

			if( ! $brands->have_posts() ) { 
			
				unset( $args['tax_query'] );
				$brands = new \WP_Query( $args );
			}
			// Cache the results for 30 minutes.
			set_transient( $transient_key, $brands, 30 * MINUTE_IN_SECONDS );
		}

		?>

		<div class="gdi-brands--slider has_bg_color">
			<div class="container">
			<h2 class="section-heading">
				<?php
				// Output the dynamic service name in italic
				printf(
					esc_html__('Get in touch with our %s Experts', 'gdi-service-locator'),
					sprintf('<em>%s</em>', esc_html( $service_name ))
				);
				?>
			</h2>
				<div class="gdi-brands--slider__wrapper">
					<?php
					// If brands are available, display them.
					if ( $brands->have_posts() ) :
						while ( $brands->have_posts() ) : $brands->the_post();
							// Get featured image or use a placeholder.
							$feature_image_url = has_post_thumbnail() ? get_the_post_thumbnail_url( get_the_ID(), 'full' ) : GDI_SERVICE_LOCATOR_URL . 'assets/library/images/placeholder_698x551.svg';
							$company_image_url = function_exists( 'get_field' ) ? get_field( 'brand_logo', get_the_ID() ) :  '' ;
							$brand_url         = function_exists( 'get_field' ) ? get_field( 'brand_url', get_the_ID() ) : '';
							if( empty( $company_image_url ) ) {
								$company_image_url = get_field( 'dark_white_brand_logo', get_the_ID() );
							}
							?>
							<div class="gdi-brands--slider__item">
								<div class="gdi-brands--slider__left-col">
									<div class="brand-image">
										<a href="<?php echo esc_url( $brand_url ); ?>" target="_blank">
											<img src="<?php echo esc_url( $company_image_url ); ?>" alt="image" width="271" height="145" decoding="async" loading="lazy"/>
										</a>
									</div>
									<p><?php echo esc_html( get_the_excerpt( get_the_ID() ) ); ?></p>
								</div>
								<div class="gdi-brands--slider__right-col">
									<div class="gdi-brand-slider">
										<img src="<?php echo esc_url( $feature_image_url ); ?>" alt="image" width="698" height="551" decoding="async" loading="lazy"/>
									</div>
								</div>
							</div>
						<?php endwhile; ?>
						<?php wp_reset_postdata(); // Reset the global post data. ?>
					<?php else : ?>
						<p><?php esc_html_e( 'No brands available.', 'great-day-improvements' ); ?></p>
					<?php endif; ?>
				</div>
			</div>
		</div>
		<?php
	}

	/**
	 * Get the latest testimonial post ID by brand slug.
	 *
	 * @param integer $service_type_id The service type id for the taxonomy filter.
	 * @param integer $brand_id The brand id for the taxonomy filter.
	 * @param string $state The state
	 * @return int|false The post ID of the latest testimonial, or false if none found.
	 */
	public function get_latest_testimonial_by_brand( $service_type_id, $brand_id, $state ) {
		if ( empty( $brand_id ) ) {
			return false;
		}
	
		// Base arguments for all queries.
		$base_args = array(
			'post_type'      => 'testimonial',
			'posts_per_page' => 1,
			'post_status'    => 'publish',
			'orderby'        => 'meta_value_num',
			'order'          => 'DESC',
			'meta_key'       => 'customer_rating', // phpcs:ignore
			'fields'         => 'ids',
		);
	
		// Meta query to filter testimonials by associated brands.
		$meta_query = array( // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
			array(
				'key'     => 'associated_brands',
				'value'   => '"' . $brand_id . '"',
				'compare' => 'LIKE',
			),
		);
	
		// Tax query to filter by service type and location.
		$tax_query = array( 'relation' => 'AND' );
	
		if ( ! empty( $service_type_id ) ) {
			$tax_query[] = array( 
				'taxonomy' => 'service-type',
				'field'    => 'term_id',
				'terms'    => $service_type_id,
			);
		}
	
		if ( ! empty( $state ) ) {
			$tax_query[] = array( 
				'taxonomy' => 'locations',
				'field'    => 'slug',
				'terms'    => sanitize_text_field( $state ),
			);
		}
	
		// Fallback 1: Query by brand AND service_type AND location.
		$args = $base_args;
		if ( ! empty( $meta_query ) ) { 
			$args['meta_query'] = $meta_query; // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
		}
		if ( ! empty( $tax_query ) ) {
			$args['tax_query'] = $tax_query; // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query
		}
	
		$query = new \WP_Query( $args );
	
		if ( $query->have_posts() ) {
			$post_ids = $query->posts;
			wp_reset_postdata();
			return $post_ids[0];
		}
	
		// Fallback 2: Query by brand only.
		$args = $base_args;
		unset( $args['tax_query'] );
	
		if ( ! empty( $meta_query ) ) { 
			$args['meta_query'] = $meta_query; // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
		}
		$query = new \WP_Query( $args );
	
		if ( $query->have_posts() ) {
			$post_ids = $query->posts;
			wp_reset_postdata();
			return $post_ids[0];
		}
		// Fallback 3: Query by service_type OR location.
		$args = $base_args;
		unset( $args['meta_query'] ); 
		$args['tax_query'] = array( 'relation' => 'OR' );  // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query
	
		if ( ! empty( $service_type_id ) ) {
			$args['tax_query'][] = array( // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query
				'taxonomy' => 'service-type',
				'field'    => 'term_id',
				'terms'    => $service_type_id,
			);
		}
	
		if ( ! empty( $state ) ) {
			$args['tax_query'][] = array( // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query
				'taxonomy' => 'locations',
				'field'    => 'slug',
				'terms'    => $state,
			);
		}
	
		$query = new \WP_Query( $args );
	
		if ( $query->have_posts() ) {
			$post_ids = $query->posts;
			wp_reset_postdata();
			return $post_ids[0];
		}
	
		// If no posts are found after all fallbacks.
		wp_reset_postdata();
		return false;
	}
	

	/**
	 * Get the term ID by taxonomy slug.
	 *
	 * @param string $brand_slug The slug of the term in the `brand-type` taxonomy.
	 * @return int|null The term ID if found, or null if not found.
	 */
	public function get_brand_id_by_slug( $brand_slug ) {

		$transient_key = 'gdi_get_brand_id_' . $brand_slug;

		$brand_term_id = get_transient( $transient_key );

		if ( false === $brand_term_id || is_user_logged_in() ) {
			// Retrieve the term by slug in the `brand-type` taxonomy.
			$brand_term_query = get_term_by( 'slug', $brand_slug, 'brand-type' );
			if( !empty( $brand_term_query ) ) {
				$brand_term_id = $brand_term_query->term_id;
				set_transient( $transient_key, $brand_term_id, 30 * MINUTE_IN_SECONDS ); // Cache for 30 minutes.
			}
		}
		
		// Return the term ID if the term is found, otherwise null.
		return $brand_term_id;
	}

	/**
	 * Update the SEO title dynamically for service locator pages.
	 *
	 * This function generates a dynamic and SEO-friendly title using query variables 
	 * such as country, state, city, line of business, and zip code. It ensures 
	 * proper sanitization of input values to adhere to WordPress VIP coding standards.
	 *
	 * @param string $title The current SEO title.
	 * @return string The updated SEO title.
	 */
	public function gdi_seo_title( $title ) {
		// Retrieve query variables and sanitize them.
		$country          = sanitize_text_field( wp_unslash( get_query_var( 'country' ) ) );
		$state            = sanitize_text_field( wp_unslash( get_query_var( 'state' ) ) );
		$city             = urldecode( sanitize_text_field( get_query_var( 'city' ) ) );
		$service_type = filter_input( INPUT_GET, 'service-type', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
		$zipcode          = filter_input( INPUT_GET, 'zipcode', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

		// Generate a descriptive and SEO-friendly title if all necessary variables are set.
		if ( ! empty( $country ) && ! empty( $state ) && ! empty( $city ) && ! empty( $zipcode ) && ! empty( $service_type ) ) {
			$title = sprintf(
				'%s in %s, %s (%s) | ZipCode %s',
				ucfirst( $service_type ),
				ucfirst( $city ),            
				ucfirst( $state ),           
				ucfirst( $country ),         
				$zipcode                      
			);
		}

		return $title;
	}

	/**
	 * Update the meta description dynamically for service locator pages.
	 *
	 * This function generates a dynamic meta description using query variables
	 * such as country, state, city, line of business, and zip code. It ensures
	 * data is sanitized and adheres to WordPress VIP coding standards.
	 *
	 * @param string $metadesc The current meta description.
	 * @return string The updated meta description.
	 */
	public function gdi_update_metadesc( $metadesc ) {
		// Retrieve query variables and sanitize them.
		$country          = sanitize_text_field( wp_unslash( get_query_var( 'country' ) ) );
		$state            = sanitize_text_field( wp_unslash( get_query_var( 'state' ) ) );
		$city             = urldecode( sanitize_text_field( get_query_var( 'city' ) ) );
		$service_type = filter_input( INPUT_GET, 'service-type', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
		$zipcode          = filter_input( INPUT_GET, 'zipcode', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

		// Generate meta description if all necessary query variables are available.
		if ( ! empty( $country ) && ! empty( $state ) && ! empty( $city ) && ! empty( $zipcode ) && ! empty( $service_type ) ) {
			$metadesc = sprintf(
				'Looking for the best %s services in %s, %s (%s)? We proudly serve the %s area, including zip code %s. Discover top-rated professionals and solutions today.',
				ucfirst( $service_type ),
				ucfirst( $city ),             
				ucfirst( $state ),            
				ucfirst( $country ),         
				ucfirst( $city ),            
				$zipcode                      
			);
		}

		return $metadesc;
	}

	/**
	 * Update the canonical URL to match the full SEO-friendly URL.
	 *
	 * This function ensures the canonical URL aligns with the full current SEO URL
	 * for service locator pages based on query variables like country, state, city,
	 * line of business, and zip code.
	 *
	 * @param string $canonical The current canonical URL.
	 * @return string The updated canonical URL.
	 */
	public function gdi_update_canonical_urls( $canonical ) {
		// Retrieve and sanitize query variables.
		$country          = sanitize_text_field( wp_unslash( get_query_var( 'country' ) ) );
		$state            = sanitize_text_field( wp_unslash( get_query_var( 'state' ) ) );
		$city             = urldecode( sanitize_text_field( get_query_var( 'city' ) ) );
		$service_type = filter_input( INPUT_GET, 'service-type', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
		$zipcode          = filter_input( INPUT_GET, 'zipcode', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

		// Check if all query variables are present.
		if ( ! empty( $country ) && ! empty( $state ) && ! empty( $city ) && ! empty( $service_type ) && ! empty( $zipcode ) ) {
			// Construct the full SEO-friendly URL using query variables.
			$canonical = home_url(
				sprintf(
					'%s/%s/%s?service-type%s&zipcode=%s',
					rawurlencode( strtolower( $country ) ),
					rawurlencode( strtolower( $state ) ),
					rawurlencode( strtolower( $city ) ),
					rawurlencode( $service_type ),
					rawurlencode( $zipcode )
				)
			);
		}

		return $canonical;
	}

	/**
	* Retrieves the 'lob_specifier' ACF field value for a given LOB taxonomy ID.
	*
	* @param int $lob_id The LOB taxonomy term ID.
	* 
	* @return string|null The value of the 'lob_specifier' field, or null if not found.
	*/
	public function get_lob_specifier_by_taxonomy_id( $lob_id ) {
		$transient_key = 'gdi_lob_specifier_' . $lob_id;

		$lob_specifier = get_transient( $transient_key );

		if ( false === $lob_specifier || is_user_logged_in() ) {  
			// Sanitize the term ID and fetch the ACF field value for the term
			$lob_specifier = get_field( 'lob_specifier', 'lob_' . absint( $lob_id ) );
			set_transient( $transient_key, $lob_specifier, 30 * MINUTE_IN_SECONDS ); // Cache for 30 minutes.
		}
   
	   return $lob_specifier;
   }
}

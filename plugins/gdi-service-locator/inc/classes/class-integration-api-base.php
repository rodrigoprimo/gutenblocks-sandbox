<?php
/**
 * Integration API Base/main class.
 *
 * @package    GDI_Service_Locator
 * @subpackage GDI_Service_Locator/public
 * @author     Multidots <info@multidots.com>
 */

 namespace GDI_Service_Locator\Inc;

 use GDI_Service_Locator\Inc\Traits\Singleton;

/**
 * Class Integration_API_Base
 */
class Integration_API_Base {
	
	use Singleton;

	/**
	 * The API base url for the Service Locator integration API.
	 *
	 * @since    1.0.0
	 * @access   private
	 * @var      string    $api_base_url    Base API URL. 
	 */
	private $api_base_url;

	/**
	 * The API username for the Service Locator integration API.
	 *
	 * @since    1.0.0
	 * @access   private
	 * @var      string    $api_username    API Username. 
	 */
	private $api_username;

	/**
	 * The API password for the Service Locator integration API.
	 *
	 * @since    1.0.0
	 * @access   private
	 * @var      string    $api_password    API Password. 
	 */
	private $api_password;

	/**
	 * The Authentication Type for the Service Locator integration API.
	 *
	 * @since    1.0.0
	 * @access   private
	 * @var      string  $auth_type  Selected authentication type.
	 */
	private $auth_type;

	/**
	 * API Authorization token.
	 *
	 * @since    1.0.0
	 * @access   private
	 * @var      string  $auth_token  Authorization token.
	 */
	private $auth_token;

	/**
	 * Construct method.
	 */
	protected function __construct() {

		add_action( 'rest_api_init', array( $this, 'register_service_type_endpoint' ) );


		// Get integration API settings.
		$service_locator_setting      = get_option( 'gdi_service_locator_settings' );

		$this->api_base_url           = isset( $service_locator_setting['api_base_url'] ) && !empty( $service_locator_setting['api_base_url'] ) ? rtrim( $service_locator_setting['api_base_url'], '/' ) : 'https://hub.g8day-dev.com/ports/pubweb';
		$this->api_username           = isset( $service_locator_setting['api_username'] ) && !empty( $service_locator_setting['api_username'] ) ? sanitize_text_field( $service_locator_setting['api_username'] ) : 'integ_pubweb';
		$this->api_password           = isset( $service_locator_setting['api_password'] ) && !empty( $service_locator_setting['api_password'] ) ? sanitize_text_field( $service_locator_setting['api_password'] ) : 'Zay-83n_WisLi7axLo3Zg_oL';
		$this->auth_type              = isset( $service_locator_setting['auth_type'] ) && !empty( $service_locator_setting['auth_type'] ) ? sanitize_text_field( $service_locator_setting['auth_type'] ) : 'username_password';
		$this->auth_token             = isset( $service_locator_setting['api_auth_value'] ) && !empty( $service_locator_setting['api_auth_value'] ) ? sanitize_text_field( $service_locator_setting['api_auth_value'] ) : 'aW50ZWdfcHVid2ViOlpheS04M25fV2lzTGk3YXhMbzNaZ19vTA==';
	}

	/**
	 * Register the Service Type terms REST API endpoint.
	 *
	 * Registers the custom REST API endpoint for retrieving Service Type terms.
	 *
	 * @since 1.0.0
	 */
	public function register_service_type_endpoint() {
		// Register a new REST route under the 'gdi/v1' namespace for Service Type terms.
		register_rest_route(
			'gdi/v1', // Namespace.
			'/service-type', // Endpoint.
			array(
				'methods'             => 'GET',
				'callback'            => array( $this, 'get_service_type_terms_callback' ),
				'permission_callback' => '__return_true', // Public access, adjust for security as needed.
			)
		);
	}

	/**
	 * Callback to retrieve service type terms.
	 *
	 * Fetches popular service type terms from the database, sorted by order number and date,
	 * and returns them as a REST response. Results are cached using a transient.
	 *
	 * @param \WP_REST_Request $request The REST API request object.
	 * @return \WP_REST_Response|\WP_Error The REST response or an error if no terms are found.
	 */
	public function get_service_type_terms_callback( \WP_REST_Request $request ) {
		// Get the limit parameter from the request, defaulting to 4 if not set.
		$limit = intval( $request->get_param( 'limit' ) ) ?: 4;

		// Generate a transient key based on the limit.
		$transient_key = 'gdi_service_type_terms_data_' . $limit;

		// Attempt to retrieve cached terms from the transient.
		$service_type_data = get_transient( $transient_key );

		// If no cached data exists, fetch terms from the database.
		if ( false === $service_type_data ) {
			$taxonomy = 'service-type';

			// Prepare arguments for fetching terms.
			$args = [
				'taxonomy'   => $taxonomy,
				'hide_empty' => false, // Include terms without associated posts.
				'meta_query' => [ // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
					[
						'key'     => 'popular_service_type',
						'value'   => '1',
						'compare' => '=', // Only include terms marked as popular.
					],
				],
				'meta_key'   => 'order_number', // phpcs:ignore
				'orderby'    => 'meta_value_num',
				'order'      => 'ASC', // Ascending order.
				'number'     => $limit, // Limit the number of terms returned.
			];

			// Fetch terms from the database.
			$terms = get_terms( $args );

			// Handle errors or empty results.
			if ( is_wp_error( $terms ) || empty( $terms ) ) {
				return new \WP_Error(
					'no_terms',
					esc_html__( 'No service type found.', 'great-day-improvements' ),
					[ 'status' => 404 ]
				);
			}

			// Initialize an array to store service type data.
			$service_type_data = [];

			// Loop through the terms and gather necessary data.
			foreach ( $terms as $term ) {
				// Retrieve custom fields for the term.
				$lob_id           = get_field( 'select_lobs', $term );
				$lob_specifier    = get_field( 'lob_specifier', 'lob_' . absint( $lob_id ) );
				$service_icon     = get_field( 'service_icon', $term );
				$service_icon_url = ! empty( $service_icon['url'] )
					? esc_url( $service_icon['url'] )
					: esc_url( GDI_SERVICE_LOCATOR_URL . 'assets/library/images/placeholder_135x135.svg' );

				// Add the term data to the result array.
				$service_type_data[] = [
					'term_id'   => absint( $term->term_id ),
					'name'      => sanitize_text_field( $term->name ),
					'specifier' => sanitize_text_field( $lob_specifier ),
					'image_url' => $service_icon_url,
				];
			}

			// Cache the result in a transient for 30 minutes.
			set_transient( $transient_key, $service_type_data, 30 * MINUTE_IN_SECONDS );
		}

		// Return the service type data as a REST response.
		return rest_ensure_response( $service_type_data );
	}

	/**
	 * Get the authentication header based on selected authentication type.
	 *
	 * @since 1.0.0
	 * @return array Authentication header.
	 */
	private function get_auth_header() {
		if ( 'authorization' === $this->auth_type && ! empty( $this->auth_token ) ) {
			// Use Authorization token.
			return array(
				'Authorization' => 'Basic ' . $this->auth_token,
			);
		} elseif ( 'username_password' === $this->auth_type && ! empty( $this->api_username ) && ! empty( $this->api_password ) ) {
			// Use Basic Authentication.
			$auth_value = base64_encode( $this->api_username . ':' . $this->api_password );
			return array(
				'Authorization' => 'Basic ' . $auth_value,
			);
		}

		// Fallback to empty array if no authentication method is set.
		return array();
	}

	/**
	 * Retrieves service area information based on service and zipcode.
	 *
	 * This function processes the API response to find `CorpRels` for the given service.
	 *
	 * @param integer $service_type_id The service type id.
	 * @param string $service_type_name The service type name.
	 * @param string $zipcode  The zipcode to query the API with.
	 * 
	 * @return array|WP_Error An array of `CorpRels` or WP_Error on failure.
	 */
	public function get_svr_area_info( $service_type_id, $service_type_name, $zipcode, $country ) {

		if( 'us' === $country ) {
			$country = 'usa';
		}

		$svc_area_scope 				= !empty( get_field( 'svc_area_scope', 'option' ) ) ? get_field( 'svc_area_scope', 'option' ) : 'gdi';
		$svc_area_classification_tag 	= !empty( get_field( 'svc_area_classification_tag', 'option' ) ) ? get_field( 'svc_area_classification_tag', 'option' ) : 'WM1';
		$service_type_name 				= $this->format_service_type_name($service_type_name);
		$cls 							= $svc_area_classification_tag . ':' . $service_type_name;
		// Initialize an array to hold matched CorpRels.
		$matched_corp_rels = array();

		$transient_key = 'gdi_get_brand_' . sanitize_key( $service_type_id )  . '_' . $zipcode;

		$matched_corp_rels = get_transient( $transient_key );

		if ( false === $matched_corp_rels || is_user_logged_in() ) {
	
			$api_url = add_query_arg(
				array(
					'postal'	=> rawurlencode( $country ) . ':' . rawurlencode( $zipcode ),
					'scope'     => $svc_area_scope,
					'cls' 		=> $cls
				),
				"{$this->api_base_url}/svc-area"
			);

			// Arguments for the request.
			$args = array(
				'method'  => 'GET',
				'headers' => array_merge(
					array( 'Accept' => 'application/json' ),
					$this->get_auth_header()
				),
			);

			// Make the API request.
			$response = wp_remote_get( $api_url, $args ); // phpcs:ignore
			// Check for errors in the response.
			if ( is_wp_error( $response ) ) {
				return $matched_corp_rels;
			}
			
			// Get the response body.
			$body = wp_remote_retrieve_body( $response );
	
			// Decode the JSON response.
			$data = json_decode( $body, true );
			$lobs_data = isset( $data['data'] ) && ! empty( $data['data'] ) ? $data['data'] : array();

			// Check if JSON decoding was successful.
			if ( is_null( $data ) || ! isset( $lobs_data['Lobs'] ) ) {
				return $matched_corp_rels;
			}
			$lob_id 		= get_field( 'select_lobs', "term_{$service_type_id}" ); // Get ACF field value.
			$lob_specifier 	= get_field( 'lob_specifier', 'lob_' . absint( $lob_id ) );
			// Loop through Lobs to find the matching lob_specifier.
			if ( isset( $lobs_data['Lobs'] ) && is_array( $lobs_data['Lobs'] ) ) {
				foreach ( $lobs_data['Lobs'] as $lob ) {
					if ( isset( $lob['Name'] ) && $lob['Name'] === $lob_specifier ) {
						if ( isset( $lob['CorpRels'] ) && is_array( $lob['CorpRels'] ) ) {
							$matched_corp_rels = $lob['CorpRels'];
						}
						break;
					}
				}
			}
			set_transient( $transient_key, $matched_corp_rels, 10 * MINUTE_IN_SECONDS ); // Cache for 30 minutes.
		}

		return $matched_corp_rels;
	}


/**
 * Transforms a string like 'One-Season Rooms' or 'Two-Season Rooms' into '1SeasonRooms'.
 *
 * This function replaces words like 'One', 'Two', etc., with their respective numbers,
 * removes spaces and hyphens, and then ensures the first letter of the first word is capitalized.
 *
 * @param string $name The input string to be transformed.
 * @return string The formatted string, or an empty string if the input is invalid.
 */
public function format_service_type_name( $name ) {
    // Ensure the input is a valid string. Return early if not.
    if ( ! is_string( $name ) || empty( $name ) ) {
        return ''; // Return an empty string if the input is not a valid string.
    }

    // Array mapping words to numbers.
    $word_to_number = array(
        'One'   => '1',
        'Two'   => '2',
        'Three' => '3',
        'Four'  => '4',
        'Five'  => '5',
    );

    // Replace words with corresponding numbers.
    foreach ( $word_to_number as $word => $number ) {
        $name = preg_replace( '/\b' . preg_quote( $word, '/' ) . '\b/', $number, $name );
    }

    // Remove spaces and hyphens.
    $name = str_replace( array( ' ', '-' ), '', $name );

    // Capitalize the first letter of the string (camelCase).
    $formatted_name = ucfirst( $name );

    // Return the formatted name.
    return $formatted_name;
}


	/**
	 * Retrieves corporate information from an external API.
	 *
	 * @param string $corp_id The ID of the corporation to retrieve information for.
	 * @return array|WP_Error The API response data on success, or a WP_Error object on failure.
	 */
	public function get_corp_info( $corp_id ) {
		$corp_data = array();

		// Sanitize input.
		$corp_id = sanitize_text_field( $corp_id );
		
		// Ensure $corp_id is a valid string and not empty.
		if ( empty( $corp_id ) ) {
			return $corp_data;
		}

		$transient_key = 'get_corp_info_' . sanitize_key( $corp_id );

		$api_data = get_transient( $transient_key );
		if ( false === $api_data || is_user_logged_in() ) {
			// Define API endpoint and arguments.
			$api_url = "{$this->api_base_url}/corp-info?id={$corp_id}";
			$args = array(
				'method'  => 'GET',
				'headers' => array_merge(
					array( 'Accept' => 'application/json' ),
					$this->get_auth_header()
				),
			);

			// Make the API request.
			$response = wp_remote_get( $api_url, $args ); // phpcs:ignore

			// Check for errors in the response.
			if ( is_wp_error( $response ) ) {

				return $corp_data;
			}

			// Get the response body.
			$body = wp_remote_retrieve_body( $response );
			// Decode the JSON response.
			$api_data = json_decode( $body, true );
		
			set_transient( $transient_key, $api_data, 10 * MINUTE_IN_SECONDS );
		}

		// Check if data is present.
		$corp_data = isset( $api_data['data'] ) && is_array( $api_data['data'] ) ? $api_data['data'] : array();
		
		return $corp_data;
	}

}



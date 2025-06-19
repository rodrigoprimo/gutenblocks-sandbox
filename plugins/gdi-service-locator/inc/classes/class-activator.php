<?php
/**
 * The activation functionality of the plugin.
 *
 * Defines the plugin name, version, and two examples hooks for how to
 * enqueue the admin-specific stylesheet and JavaScript.
 *
 * @package    GDI_Service_Locator
 * @subpackage GDI_Service_Locator/admin
 * @author     Multidots <info@multidots.com>
 */

namespace GDI_Service_Locator\Inc;

use GDI_Service_Locator\Inc\Traits\Singleton;

/**
 * Activator class file.
 */
class Activator {

	use Singleton;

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
	}

	/**
	 * Register the stylesheets for the admin area.
	 *
	 * @since    1.0.0
	 */
	public static function activate() {
		$version = 7;

		self::gdi_service_locator_create_zipcode_table();
		flush_rewrite_rules(); // phpcs:ignore
		if ( version_compare( $version, get_bloginfo( 'version' ), '>=' ) ) {
			return true;
		} else {
			wp_die( esc_html_e( 'Please activate Twenty two theme', 'gdi-service-locator' ), 'Theme dependency check', array( 'back_link' => true ) );
		}
		return true;

	}

	public static function gdi_service_locator_create_zipcode_table() {
		global $wpdb;
		$table_name = $wpdb->base_prefix . 'zipcode_data'; // Ensures network-wide table
		// Get charset and collation settings
		$charset_collate = $wpdb->get_charset_collate();

		// Check if the table already exists
		try {
			$existing_table = $wpdb->get_var( // phpcs:ignore
				$wpdb->prepare( // phpcs:ignore
					'SHOW TABLES LIKE %s', 
					$wpdb->esc_like( $table_name ) 
				) 
			);
			// If the table doesn't exist, create it
			if ( $existing_table !== $table_name ) {
				$sql = "CREATE TABLE `{$table_name}` (
					id int(11) NOT NULL AUTO_INCREMENT,
					zipcode VARCHAR(20) NOT NULL,
					city VARCHAR(100) NOT NULL,
					state VARCHAR(100) NOT NULL,
					county VARCHAR(100) NOT NULL,
					PRIMARY KEY (id),
					UNIQUE KEY zipcode (zipcode)
					) $charset_collate;";

				// Load the required WordPress function for database upgrade
				require_once ABSPATH . 'wp-admin/includes/upgrade.php';

				// Execute the SQL to create or update the table structure
				dbDelta( $sql );
			}
		} catch ( \Exception $e ) {
			
		}
	}
}

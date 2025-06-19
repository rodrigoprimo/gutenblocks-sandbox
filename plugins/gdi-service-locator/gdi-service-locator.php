<?php

/**
 * The plugin bootstrap file
 *
 * This file is read by WordPress to generate the plugin information in the plugin
 * admin area. This file also includes all of the dependencies used by the plugin,
 * registers the activation and deactivation functions, and defines a function
 * that starts the plugin.
 *
 * @link              https://www.multidots.com/
 * @since             1.0.0
 * @package           GDI_Service_Locator
 *
 * @wordpress-plugin
 * Plugin Name:       GDI - Service Locator
 * Plugin URI:        https://www.multidots.com/
 * Description:       The GDI - Service Locator Plugin allows users to display and access Lobs (Lines of Business) information through a customizable, location-based interface, providing an easy way to configure and display business data on your website.
 * Version:           1.1.0
 * Author:            Multidots
 * Author URI:        https://www.multidots.com/
 * License:           GPL-2.0+
 * License URI:       http://www.gnu.org/licenses/gpl-2.0.txt
 * Text Domain:       gdi-service-locator
 * Domain Path:       /languages
 */

namespace GDI_Service_Locator;

// If this file is called directly, abort.
if ( ! defined( 'WPINC' ) ) {
	die;
}

define( 'GDI_SERVICE_LOCATOR_VERSION', '1.1.0' );
define( 'GDI_SERVICE_LOCATOR_URL', plugin_dir_url( __FILE__ ) );
define( 'GDI_SERVICE_LOCATOR_DIR', plugin_dir_path( __FILE__ ) );
define( 'GDI_SERVICE_LOCATOR_BASEPATH', plugin_basename( __FILE__ ) );
define( 'GDI_SERVICE_LOCATOR_SRC_BLOCK_DIR_PATH', untrailingslashit( GDI_SERVICE_LOCATOR_DIR . 'assets/build/js/blocks' ) );

if ( ! defined( 'GDI_SERVICE_LOCATOR_PATH' ) ) {
	define( 'GDI_SERVICE_LOCATOR_PATH', __DIR__ );
}

// Load the autoloader.
require_once plugin_dir_path( __FILE__ ) . '/inc/helpers/autoloader.php';


register_activation_hook( __FILE__, array( \GDI_Service_Locator\Inc\Activator::class, 'activate' ) );
register_deactivation_hook( __FILE__, array( \GDI_Service_Locator\Inc\Deactivator::class, 'deactivate' ) );

/**
 * Begins execution of the plugin.
 *
 * @since    1.0.0
 */
function run_md_scaffold() {
	new \GDI_Service_Locator\Inc\GDI_Service_Locator();
}
run_md_scaffold();
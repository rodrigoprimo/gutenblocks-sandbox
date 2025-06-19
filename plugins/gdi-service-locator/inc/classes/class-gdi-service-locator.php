<?php
/**
 * The core plugin class.
 *
 * @since      1.0.0
 * @package    GDI_Service_Locator
 * @subpackage GDI_Service_Locator/includes
 * @author     Multidots <info@multidots.com>
 */

namespace GDI_Service_Locator\Inc;

use GDI_Service_Locator\Inc\Blocks;
use GDI_Service_Locator\Inc\Traits\Singleton;

/**
 * Main class File.
 */
class GDI_Service_Locator {


	use Singleton;

	/**
	 * The loader that's responsible for maintaining and registering all hooks that power
	 * the plugin.
	 *
	 * @since    1.0.0
	 * @access   protected
	 * @var      GDI_Service_Locator_Loader    $loader    Maintains and registers all hooks for the plugin.
	 */
	protected $loader;

	/**
	 * The unique identifier of this plugin.
	 *
	 * @since    1.0.0
	 * @access   protected
	 * @var      string    $plugin_name    The string used to uniquely identify this plugin.
	 */
	protected $plugin_name;

	/**
	 * The current version of the plugin.
	 *
	 * @since    1.0.0
	 * @access   protected
	 * @var      string    $version    The current version of the plugin.
	 */
	protected $version;

	/**
	 * Define the core functionality of the plugin.
	 *
	 * @since    1.0.0
	 */
	public function __construct() {
		if ( defined( 'GDI_SERVICE_LOCATOR_VERSION' ) ) {
			$this->version = GDI_SERVICE_LOCATOR_VERSION;
		} else {
			$this->version = '1.1.0';
		}
		$this->plugin_name = 'gdi-service-locator';

		Front::get_instance();
		Admin::get_instance();
		Activator::get_instance();
		Deactivator::get_instance();
		I18::get_instance();
		Blocks::get_instance();
		Register_Lob_Taxonomy::get_instance();
		Integration_API_Base::get_instance();
		Register_Service_Locator_ACF_Fields::get_instance();
		Import_Zipcode_Csv::get_instance();
	}
}

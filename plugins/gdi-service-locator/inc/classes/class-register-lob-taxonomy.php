<?php
/**
 * Register Lob taxonomy
 *
 * @package    GDI_Service_Locator
 * @subpackage GDI_Service_Locator/public
 * @author     Multidots <info@multidots.com>
 */

namespace GDI_Service_Locator\Inc;

use GDI_Service_Locator\Inc\Traits\Singleton;

/**
 * Class for register lob taxonomy.
 */
class Register_Lob_Taxonomy {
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
		add_action( 'init', array( $this, 'register_lob_taxonomy' ) );

	}

	/**
	 * Register Taxonomy Lob.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function register_lob_taxonomy() {

		$labels = array(
			'name'              => _x( 'Lines of Business', 'taxonomy general name', 'gdi-service-locator' ),
			'singular_name'     => _x( 'Line of Business', 'taxonomy singular name', 'gdi-service-locator' ),
			'search_items'      => __( 'Search Lines of Business', 'gdi-service-locator' ),
			'all_items'         => __( 'All Lines of Business', 'gdi-service-locator' ),
			'parent_item'       => __( 'Parent Line of Business', 'gdi-service-locator' ),
			'parent_item_colon' => __( 'Parent Line of Business:', 'gdi-service-locator' ),
			'edit_item'         => __( 'Edit Line of Business', 'gdi-service-locator' ),
			'update_item'       => __( 'Update Line of Business', 'gdi-service-locator' ),
			'add_new_item'      => __( 'Add New Line of Business', 'gdi-service-locator' ),
			'new_item_name'     => __( 'New Line of Business Name', 'gdi-service-locator' ),
			'menu_name'         => __( 'Line of Business', 'gdi-service-locator' ),
		);
		
		$args = array(
			'labels'             => $labels,
			'description'        => __( 'Line of Business', 'gdi-service-locator' ),
			'hierarchical'       => false,
			'public'             => true,
			'publicly_queryable' => true,
			'show_ui'            => true,
			'show_in_menu'       => true,
			'show_in_nav_menus'  => true,
			'show_tagcloud'      => true,
			'show_in_quick_edit' => true,
			'show_admin_column'  => true,
			'show_in_rest'       => true,
		);
		register_taxonomy( 'lob', array( 'services' ), $args );
	}

}

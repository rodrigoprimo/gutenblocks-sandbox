<?php
/**
 * Register Custom Taxonomies
 *
 * @package great-day-improvements
 */

namespace GREAT_DAY_IMPROVEMENTS\Includes;

use GREAT_DAY_IMPROVEMENTS\Includes\Traits\Singleton;

/**
 * Class for register taxonomies.
 */
class Register_Taxonomies {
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

		add_action( 'init', array( $this, 'register_services_taxonomy' ) );
		add_action( 'init', array( $this, 'register_topics_taxonomy' ) );
		add_action( 'init', array( $this, 'register_locations_taxonomy' ) );
		add_action( 'init', array( $this, 'register_type_taxonomy' ) );
		
	}

	/**
	 * Register Taxonomy Services.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function register_services_taxonomy() {

		$labels = array(
			'name'              => _x( 'Services', 'taxonomy general name', 'great-day-improvements' ),
			'singular_name'     => _x( 'Service', 'taxonomy singular name', 'great-day-improvements' ),
			'search_items'      => __( 'Search Services', 'great-day-improvements' ),
			'all_items'         => __( 'All Services', 'great-day-improvements' ),
			'parent_item'       => __( 'Parent Service', 'great-day-improvements' ),
			'parent_item_colon' => __( 'Parent Service:', 'great-day-improvements' ),
			'edit_item'         => __( 'Edit Service', 'great-day-improvements' ),
			'update_item'       => __( 'Update Service', 'great-day-improvements' ),
			'add_new_item'      => __( 'Add New Service', 'great-day-improvements' ),
			'new_item_name'     => __( 'New Service Name', 'great-day-improvements' ),
			'menu_name'         => __( 'Services', 'great-day-improvements' ),
		);
		$args   = array(
			'labels'             => $labels,
			'description'        => __( 'Services', 'great-day-improvements' ),
			'hierarchical'       => true,
			'public'             => false,
			'publicly_queryable' => false,
			'show_ui'            => true,
			'show_in_menu'       => true,
			'show_in_nav_menus'  => true,
			'show_tagcloud'      => true,
			'show_in_quick_edit' => true,
			'show_admin_column'  => true,
			'show_in_rest'       => true,
		);
		register_taxonomy( 'service-type', array( 'brands', 'guides', 'projects', 'testimonial', 'post', 'news', 'attachment' ), $args );
	}

	/**
	 * Register Taxonomy Topics.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function register_topics_taxonomy() {

		$labels = array(
			'name'              => _x( 'Topics', 'taxonomy general name', 'great-day-improvements' ),
			'singular_name'     => _x( 'Topic', 'taxonomy singular name', 'great-day-improvements' ),
			'search_items'      => __( 'Search Topics', 'great-day-improvements' ),
			'all_items'         => __( 'All Topics', 'great-day-improvements' ),
			'parent_item'       => __( 'Parent Topic', 'great-day-improvements' ),
			'parent_item_colon' => __( 'Parent Topic:', 'great-day-improvements' ),
			'edit_item'         => __( 'Edit Topic', 'great-day-improvements' ),
			'update_item'       => __( 'Update Topic', 'great-day-improvements' ),
			'add_new_item'      => __( 'Add New Topic', 'great-day-improvements' ),
			'new_item_name'     => __( 'New Topic Name', 'great-day-improvements' ),
			'menu_name'         => __( 'Topics', 'great-day-improvements' ),
		);
		$args   = array(
			'labels'             => $labels,
			'description'        => __( 'Topics', 'great-day-improvements' ),
			'hierarchical'       => false,
			'public'             => false,
			'publicly_queryable' => false,
			'show_ui'            => true,
			'show_in_menu'       => true,
			'show_in_nav_menus'  => true,
			'show_tagcloud'      => true,
			'show_in_quick_edit' => true,
			'show_admin_column'  => true,
			'show_in_rest'       => true,
		);
		register_taxonomy( 'topic', array( 'services', 'guides', 'projects', 'testimonial', 'post', 'news', 'attachment' ), $args );
	}

	/**
	 * Register Taxonomy Locations.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function register_locations_taxonomy() {

		$labels = array(
			'name'              => _x( 'Locations', 'taxonomy general name', 'great-day-improvements' ),
			'singular_name'     => _x( 'Location', 'taxonomy singular name', 'great-day-improvements' ),
			'search_items'      => __( 'Search Locations', 'great-day-improvements' ),
			'all_items'         => __( 'All Locations', 'great-day-improvements' ),
			'parent_item'       => __( 'Parent Location', 'great-day-improvements' ),
			'parent_item_colon' => __( 'Parent Location:', 'great-day-improvements' ),
			'edit_item'         => __( 'Edit Location', 'great-day-improvements' ),
			'update_item'       => __( 'Update Location', 'great-day-improvements' ),
			'add_new_item'      => __( 'Add New Location', 'great-day-improvements' ),
			'new_item_name'     => __( 'New Location Name', 'great-day-improvements' ),
			'menu_name'         => __( 'Locations', 'great-day-improvements' ),
		);
		$args   = array(
			'labels'             => $labels,
			'description'        => __( 'Locations', 'great-day-improvements' ),
			'hierarchical'       => true,
			'public'             => false,
			'publicly_queryable' => false,
			'show_ui'            => true,
			'show_in_menu'       => true,
			'show_in_nav_menus'  => true,
			'show_tagcloud'      => true,
			'show_in_quick_edit' => true,
			'show_admin_column'  => true,
			'show_in_rest'       => true,
		);
		register_taxonomy( 'locations', array( 'guides', 'projects', 'testimonial', 'post', 'news', 'attachment' ), $args );
	}

	/**
	 * Register Taxonomy Types.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function register_type_taxonomy() {

		$labels = array(
			'name'              => _x( 'Types', 'taxonomy general name', 'great-day-improvements' ),
			'singular_name'     => _x( 'type', 'taxonomy singular name', 'great-day-improvements' ),
			'search_items'      => __( 'Search Types', 'great-day-improvements' ),
			'all_items'         => __( 'All Types', 'great-day-improvements' ),
			'parent_item'       => __( 'Parent type', 'great-day-improvements' ),
			'parent_item_colon' => __( 'Parent type:', 'great-day-improvements' ),
			'edit_item'         => __( 'Edit type', 'great-day-improvements' ),
			'update_item'       => __( 'Update type', 'great-day-improvements' ),
			'add_new_item'      => __( 'Add New type', 'great-day-improvements' ),
			'new_item_name'     => __( 'New type Name', 'great-day-improvements' ),
			'menu_name'         => __( 'Types', 'great-day-improvements' ),
		);
		$args   = array(
			'labels'             => $labels,
			'description'        => __( 'Types', 'great-day-improvements' ),
				'hierarchical'       => true,
				'public'             => true,
				'publicly_queryable' => false,
				'show_ui'            => true,
				'show_in_menu'       => false,
				'show_in_nav_menus'  => true,
				'show_tagcloud'      => true,
				'show_in_quick_edit' => true,
				'show_admin_column'  => true,
				'show_in_rest'       => true,
		);
		register_taxonomy( 'types', array( 'testimonial' ), $args );
	}
}

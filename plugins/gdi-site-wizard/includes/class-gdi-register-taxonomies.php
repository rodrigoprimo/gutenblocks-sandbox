<?php
/**
 * Class for Registering Taxonomies
 *
 * This class handles the registration of custom taxonomies.
 *
 * @since 1.0.0
 * @package gdi
 */

defined( 'ABSPATH' ) || die;

if ( ! class_exists( 'GDI_Register_Taxonomies' ) ) {

	/**
	 * Class GDI_Register_Taxonomies.
	 *
	 * Registers custom taxonomies for the custom post type `header-footer`.
	 *
	 * @since 1.0.0
	 */
	class GDI_Register_Taxonomies {

		/**
		 * Initialize hooks for registering taxonomy.
		 *
		 * Hooks the taxonomy registration to the 'init' action.
		 *
		 * @since 1.0.0
		 */
		public function load() {
			add_action( 'init', array( $this, 'gdi_register_header_footer_taxonomy' ) );
			add_action( 'init', array( $this, 'gdi_check_and_create_menus' ) );
		}

		/**
		 * Check if specific terms in the menu_type taxonomy exist and create them if they don't.
		 *
		 * @since 1.0.0
		 */
		public function gdi_check_and_create_menus() {
			$menus = array(
				'Primary Header',
				'Primary Footer',
			);

			// Get existing terms in the menu_type taxonomy
			$existing_terms = get_terms( array(
				'taxonomy' => 'menu_type',
				'hide_empty' => false, // Set to true if you only want to retrieve terms that have posts
			) );

			// Create an array of existing term names for easier checking
			$existing_term_names = wp_list_pluck( $existing_terms, 'name' );

			// Create terms if they don't exist
			foreach ( $menus as $menu_name ) {
				// If the term doesn't exist, create it
				if ( ! in_array( $menu_name, $existing_term_names, true ) ) {
					wp_insert_term( $menu_name, 'menu_type' );
				}
			}
		}

		/**
		 * Registers the taxonomy `header-footer-type` for the `header-footer` post type.
		 *
		 * @since 1.0.0
		 */
		public function gdi_register_header_footer_taxonomy() {
			$labels = array(
				'name'              => _x( 'Menu Types', 'taxonomy general name', 'gdi' ),
				'singular_name'     => _x( 'Menu Type', 'taxonomy singular name', 'gdi' ),
				'search_items'      => __( 'Search Menu Types', 'gdi' ),
				'all_items'         => __( 'All Menu Types', 'gdi' ),
				'parent_item'       => __( 'Parent Menu Type', 'gdi' ),
				'parent_item_colon' => __( 'Parent Menu Type:', 'gdi' ),
				'edit_item'         => __( 'Edit Menu Type', 'gdi' ),
				'update_item'       => __( 'Update Menu Type', 'gdi' ),
				'add_new_item'      => __( 'Add New Menu Type', 'gdi' ),
				'new_item_name'     => __( 'New Menu Type Name', 'gdi' ),
				'menu_name'         => __( 'Menu Type', 'gdi' ),
			);
			$args   = array(
				'labels'             => $labels,
				'description'        => __( 'Menu Type', 'gdi' ),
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
			register_taxonomy( 'menu_type', 'gdi-menu', $args );
		}
	}
}

<?php
/**
 * GDI Register Post Types Class.
 *
 * Handles the registration of custom post types used in GDI plugin.
 *
 * @since 1.0.0
 * @package GDI
 */

defined( 'ABSPATH' ) || die; // Prevent direct access.

/**
 * Class GDI_Register_Post_Types
 *
 * This class registers the Header and Footer custom post type (CPT) for managing header and footer content.
 *
 * @since 1.0.0
 */
if ( ! class_exists( 'GDI_Register_Post_Types' ) ) {

	class GDI_Register_Post_Types {

		/**
		 * Initialize hooks for registering post types.
		 *
		 * Hooks the post type registration to the 'init' action.
		 *
		 * @since 1.0.0
		 */
		public function load() {
			add_action( 'init', array( $this, 'register_header_and_footer_cpt' ) );
		}

		/**
		 * Registers the Header and Footer Custom Post Type (CPT).
		 *
		 * Registers a custom post type to manage headers and footers, used for various site components.
		 * This CPT does not allow post creation via WordPress UI for improved security.
		 *
		 * @since 1.0.0
		 * @return void
		 */
		public function register_header_and_footer_cpt() {

			$labels = array(
				'name'                  => _x( 'GDI Menus', 'Post Type General Name', 'gdi' ),
				'singular_name'         => _x( 'GDI Menu', 'Post Type Singular Name', 'gdi' ),
				'menu_name'             => _x( 'GDI Menus', 'Admin Menu text', 'gdi' ),
				'name_admin_bar'        => _x( 'GDI Menu', 'Add New on Toolbar', 'gdi' ),
				'archives'              => __( 'GDI Menu Archives', 'gdi' ),
				'attributes'            => __( 'GDI Menu Attributes', 'gdi' ),
				'parent_item_colon'     => __( 'Parent GDI Menu:', 'gdi' ),
				'all_items'             => __( 'GDI Menus', 'gdi' ),
				'add_new_item'          => __( 'Add New GDI Menu', 'gdi' ),
				'add_new'               => __( 'Add New', 'gdi' ),
				'new_item'              => __( 'New GDI Menu', 'gdi' ),
				'edit_item'             => __( 'Edit GDI Menu', 'gdi' ),
				'update_item'           => __( 'Update GDI Menu', 'gdi' ),
				'view_item'             => __( 'View GDI Menu', 'gdi' ),
				'view_items'            => __( 'View GDI Menus', 'gdi' ),
				'search_items'          => __( 'Search GDI Menu', 'gdi' ),
				'not_found'             => __( 'Not found', 'gdi' ),
				'not_found_in_trash'    => __( 'Not found in Trash', 'gdi' ),
				'featured_image'        => __( 'Featured Image', 'gdi' ),
				'set_featured111_image' => __( 'Set featured image', 'gdi' ),
				'remove_featured_image' => __( 'Remove featured image', 'gdi' ),
				'use_featured_image'    => __( 'Use as featured image', 'gdi' ),
				'insert_into_item'      => __( 'Insert into GDI Menu', 'gdi' ),
				'uploaded_to_this_item' => __( 'Uploaded to this GDI Menu', 'gdi' ),
				'items_list'            => __( 'GDI Menus list', 'gdi' ),
				'items_list_navigation' => __( 'GDI Menus list navigation', 'gdi' ),
				'filter_items_list'     => __( 'Filter GDI Menus list', 'gdi' ),
			);

			$args   = array(
				'label'              => __( 'GDI Menu', 'gdi' ),
				'description'        => '',
				'labels'             => $labels,
				'menu_icon'          => 'dashicons-admin-post',
				'supports' => array('title', 'editor', 'page-attributes', 'custom-fields'),
				'taxonomies' => array(),
				'public' => true,
				'show_ui' => true,
				'show_in_menu' => 'themes.php',
				'menu_position' => 5,
				'show_in_admin_bar' => true,
				'show_in_nav_menus' => true,
				'can_export' => true,
				'has_archive' => true,
				'hierarchical' => true,
				'exclude_from_search' => true,
				'show_in_rest' => true,
				'publicly_queryable' => false,
				'capability_type' => 'page',
				'capabilities' => array(
					'edit_post'          => 'switch_themes',
					'read_post'          => 'switch_themes',
					'delete_post'        => 'switch_themes',
					'edit_posts'         => 'switch_themes',
					'edit_others_posts'  => 'switch_themes',
					'publish_posts'      => 'switch_themes',
					'read_private_posts' => 'switch_themes',
				),
			);

			register_post_type( 'gdi-menu', $args );
		}
		
	}
}
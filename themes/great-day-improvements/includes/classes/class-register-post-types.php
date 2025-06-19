<?php
/**
 * Register Post Types
 *
 * @package great-day-improvements
 */

namespace GREAT_DAY_IMPROVEMENTS\Includes;

use GREAT_DAY_IMPROVEMENTS\Includes\Traits\Singleton;

/**
 * Class for register post types.
 */
class Register_Post_Types {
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
		add_action( 'init', array( $this, 'register_brands_cpt' ), 10 );
		add_action( 'init', array( $this, 'register_services_cpt' ), 10 );
		add_action( 'init', array( $this, 'register_press_releases_cpt' ), 10 );
		add_action( 'init', array( $this, 'register_testimonial_cpt' ), 10 );
		add_action( 'init', array( $this, 'register_featured_projects_cpt' ), 10 );
		add_action( 'init', array( $this, 'register_guides_cpt' ), 10 );

		//Change the permalink structure for the default post type.
		add_action( 'init', array( $this, 'gdi_post_rewrite_rules' ) );
		add_filter( 'post_link', array( $this, 'gdi_post_permalink_structure' ), 10, 2 );
	}

	/**
	 * Register Custom Post Type Brand.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function register_brands_cpt() {

		$labels = array(
			'name'                  => _x( 'Brands', 'Post Type General Name', 'great-day-improvements' ),
			'singular_name'         => _x( 'Brand', 'Post Type Singular Name', 'great-day-improvements' ),
			'menu_name'             => _x( 'Brands', 'Admin Menu text', 'great-day-improvements' ),
			'name_admin_bar'        => _x( 'Brand', 'Add New on Toolbar', 'great-day-improvements' ),
			'archives'              => __( 'Brand Archives', 'great-day-improvements' ),
			'attributes'            => __( 'Brand Attributes', 'great-day-improvements' ),
			'parent_item_colon'     => __( 'Parent Brand:', 'great-day-improvements' ),
			'all_items'             => __( 'All Brands', 'great-day-improvements' ),
			'add_new_item'          => __( 'Add New Brand', 'great-day-improvements' ),
			'add_new'               => __( 'Add New', 'great-day-improvements' ),
			'new_item'              => __( 'New Brand', 'great-day-improvements' ),
			'edit_item'             => __( 'Edit Brand', 'great-day-improvements' ),
			'update_item'           => __( 'Update Brand', 'great-day-improvements' ),
			'view_item'             => __( 'View Brand', 'great-day-improvements' ),
			'view_items'            => __( 'View Brands', 'great-day-improvements' ),
			'search_items'          => __( 'Search Brand', 'great-day-improvements' ),
			'not_found'             => __( 'Not found', 'great-day-improvements' ),
			'not_found_in_trash'    => __( 'Not found in Trash', 'great-day-improvements' ),
			'featured_image'        => __( 'Featured Image', 'great-day-improvements' ),
			'set_featured_image'    => __( 'Set featured image', 'great-day-improvements' ),
			'remove_featured_image' => __( 'Remove featured image', 'great-day-improvements' ),
			'use_featured_image'    => __( 'Use as featured image', 'great-day-improvements' ),
			'insert_into_item'      => __( 'Insert into Brand', 'great-day-improvements' ),
			'uploaded_to_this_item' => __( 'Uploaded to this Brand', 'great-day-improvements' ),
			'items_list'            => __( 'Brands list', 'great-day-improvements' ),
			'items_list_navigation' => __( 'Brands list navigation', 'great-day-improvements' ),
			'filter_items_list'     => __( 'Filter Brands list', 'great-day-improvements' ),
		);
		$args   = array(
			'label'               => __( 'Brand', 'great-day-improvements' ),
			'description'         => __( 'The Brands', 'great-day-improvements' ),
			'labels'              => $labels,
			'menu_icon'           => 'dashicons-shield-alt',
			'supports'            => array(
				'title',
				'editor',
				'excerpt',
				'thumbnail',
				'author',
				'custom-fields',
				'page-attributes',
			),
			'taxonomies'          => array(),
			'public'              => true,
			'show_ui'             => true,
			'show_in_menu'        => true,
			'menu_position'       => 5,
			'show_in_admin_bar'   => true,
			'show_in_nav_menus'   => true,
			'can_export'          => true,
			'has_archive'         => false,
			'hierarchical'        => false,
			'exclude_from_search' => false,
			'show_in_rest'        => true,
			'publicly_queryable'  => false,
			'capability_type'     => 'page',
		);

		register_post_type( 'brands', $args );
	}

	/**
	 * Register Custom Post Type Services.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function register_services_cpt() {

		$labels = array(
			'name'                  => _x( 'Services', 'Post Type General Name', 'great-day-improvements' ),
			'singular_name'         => _x( 'Service', 'Post Type Singular Name', 'great-day-improvements' ),
			'menu_name'             => _x( 'Services', 'Admin Menu text', 'great-day-improvements' ),
			'name_admin_bar'        => _x( 'Service', 'Add New on Toolbar', 'great-day-improvements' ),
			'archives'              => __( 'Service Archives', 'great-day-improvements' ),
			'attributes'            => __( 'Service Attributes', 'great-day-improvements' ),
			'parent_item_colon'     => __( 'Parent Service:', 'great-day-improvements' ),
			'all_items'             => __( 'All Services', 'great-day-improvements' ),
			'add_new_item'          => __( 'Add New Service', 'great-day-improvements' ),
			'add_new'               => __( 'Add New', 'great-day-improvements' ),
			'new_item'              => __( 'New Service', 'great-day-improvements' ),
			'edit_item'             => __( 'Edit Service', 'great-day-improvements' ),
			'update_item'           => __( 'Update Service', 'great-day-improvements' ),
			'view_item'             => __( 'View Service', 'great-day-improvements' ),
			'view_items'            => __( 'View Services', 'great-day-improvements' ),
			'search_items'          => __( 'Search Service', 'great-day-improvements' ),
			'not_found'             => __( 'Not found', 'great-day-improvements' ),
			'not_found_in_trash'    => __( 'Not found in Trash', 'great-day-improvements' ),
			'featured_image'        => __( 'Featured Image', 'great-day-improvements' ),
			'set_featured_image'    => __( 'Set featured image', 'great-day-improvements' ),
			'remove_featured_image' => __( 'Remove featured image', 'great-day-improvements' ),
			'use_featured_image'    => __( 'Use as featured image', 'great-day-improvements' ),
			'insert_into_item'      => __( 'Insert into Service', 'great-day-improvements' ),
			'uploaded_to_this_item' => __( 'Uploaded to this Service', 'great-day-improvements' ),
			'items_list'            => __( 'Services list', 'great-day-improvements' ),
			'items_list_navigation' => __( 'Services list navigation', 'great-day-improvements' ),
			'filter_items_list'     => __( 'Filter Services list', 'great-day-improvements' ),
		);
		$args   = array(
			'label'               => __( 'Service', 'great-day-improvements' ),
			'description'         => __( 'The Services', 'great-day-improvements' ),
			'labels'              => $labels,
			'menu_icon'           => 'dashicons-admin-generic',
			'supports'            => array(
				'title',
				'editor',
				'excerpt',
				'thumbnail',
				'revisions',
				'author',
				'custom-fields',
				'page-attributes',
			),
			'taxonomies'          => array(),
			'public'              => true,
			'show_ui'             => true,
			'show_in_menu'        => true,
			'menu_position'       => 5,
			'show_in_admin_bar'   => true,
			'show_in_nav_menus'   => true,
			'can_export'          => true,
			'has_archive'         => false,
			'hierarchical'        => true,
			'exclude_from_search' => false,
			'show_in_rest'        => true,
			'publicly_queryable'  => true,
			'capability_type'     => 'page',
		);

		register_post_type( 'services', $args );
	}

	/**
	 * Register Custom Post Type Press Release.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function register_press_releases_cpt() {

		$labels = array(
			'name'                  => _x( 'Press Releases', 'Post Type General Name', 'great-day-improvements' ),
			'singular_name'         => _x( 'Press Release', 'Post Type Singular Name', 'great-day-improvements' ),
			'menu_name'             => _x( 'Press Releases', 'Admin Menu text', 'great-day-improvements' ),
			'name_admin_bar'        => _x( 'Press Release', 'Add New on Toolbar', 'great-day-improvements' ),
			'archives'              => __( 'Press Release Archives', 'great-day-improvements' ),
			'attributes'            => __( 'Press Release Attributes', 'great-day-improvements' ),
			'parent_item_colon'     => __( 'Parent Press Release:', 'great-day-improvements' ),
			'all_items'             => __( 'All Press Releases', 'great-day-improvements' ),
			'add_new_item'          => __( 'Add New Press Release', 'great-day-improvements' ),
			'add_new'               => __( 'Add New', 'great-day-improvements' ),
			'new_item'              => __( 'New Press Release', 'great-day-improvements' ),
			'edit_item'             => __( 'Edit Press Release', 'great-day-improvements' ),
			'update_item'           => __( 'Update Press Release', 'great-day-improvements' ),
			'view_item'             => __( 'View Press Release', 'great-day-improvements' ),
			'view_items'            => __( 'View Press Releases', 'great-day-improvements' ),
			'search_items'          => __( 'Search Press Release', 'great-day-improvements' ),
			'not_found'             => __( 'Not found', 'great-day-improvements' ),
			'not_found_in_trash'    => __( 'Not found in Trash', 'great-day-improvements' ),
			'featured_image'        => __( 'Featured Image', 'great-day-improvements' ),
			'set_featured_image'    => __( 'Set featured image', 'great-day-improvements' ),
			'remove_featured_image' => __( 'Remove featured image', 'great-day-improvements' ),
			'use_featured_image'    => __( 'Use as featured image', 'great-day-improvements' ),
			'insert_into_item'      => __( 'Insert into Press Release', 'great-day-improvements' ),
			'uploaded_to_this_item' => __( 'Uploaded to this Press Release', 'great-day-improvements' ),
			'items_list'            => __( 'Press Releases list', 'great-day-improvements' ),
			'items_list_navigation' => __( 'Press Releases list navigation', 'great-day-improvements' ),
			'filter_items_list'     => __( 'Filter Press Releases list', 'great-day-improvements' ),
		);
		$args   = array(
			'label'               => __( 'Press Release', 'great-day-improvements' ),
			'description'         => __( 'The Press Releases', 'great-day-improvements' ),
			'labels'              => $labels,
			'menu_icon'           => 'dashicons-media-text',
			'supports'            => array(
				'title',
				'editor',
				'excerpt',
				'thumbnail',
				'revisions',
				'author',
				'custom-fields',
			),
			'taxonomies'          => array(),
			'public'              => true,
			'show_ui'             => true,
			'show_in_menu'        => true,
			'menu_position'       => 5,
			'show_in_admin_bar'   => true,
			'show_in_nav_menus'   => true,
			'can_export'          => true,
			'has_archive'         => false,
			'hierarchical'        => false,
			'exclude_from_search' => false,
			'show_in_rest'        => true,
			'publicly_queryable'  => true,
			'capability_type'     => 'post',
		);

		register_post_type( 'news', $args );
	}


	/**
	 * Register Custom Post Type Testimonial.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function register_testimonial_cpt() {

		$labels = array(
			'name'                  => _x( 'Testimonials', 'Post Type General Name', 'great-day-improvements' ),
			'singular_name'         => _x( 'Testimonial', 'Post Type Singular Name', 'great-day-improvements' ),
			'menu_name'             => _x( 'Testimonials', 'Admin Menu text', 'great-day-improvements' ),
			'name_admin_bar'        => _x( 'Testimonial', 'Add New on Toolbar', 'great-day-improvements' ),
			'archives'              => __( 'Testimonial Archives', 'great-day-improvements' ),
			'attributes'            => __( 'Testimonial Attributes', 'great-day-improvements' ),
			'parent_item_colon'     => __( 'Parent Testimonial:', 'great-day-improvements' ),
			'all_items'             => __( 'All Testimonials', 'great-day-improvements' ),
			'add_new_item'          => __( 'Add New Testimonial', 'great-day-improvements' ),
			'add_new'               => __( 'Add New', 'great-day-improvements' ),
			'new_item'              => __( 'New Testimonial', 'great-day-improvements' ),
			'edit_item'             => __( 'Edit Testimonial', 'great-day-improvements' ),
			'update_item'           => __( 'Update Testimonial', 'great-day-improvements' ),
			'view_item'             => __( 'View Testimonial', 'great-day-improvements' ),
			'view_items'            => __( 'View Testimonials', 'great-day-improvements' ),
			'search_items'          => __( 'Search Testimonial', 'great-day-improvements' ),
			'not_found'             => __( 'Not found', 'great-day-improvements' ),
			'not_found_in_trash'    => __( 'Not found in Trash', 'great-day-improvements' ),
			'featured_image'        => __( 'Featured Image', 'great-day-improvements' ),
			'set_featured_image'    => __( 'Set featured image', 'great-day-improvements' ),
			'remove_featured_image' => __( 'Remove featured image', 'great-day-improvements' ),
			'use_featured_image'    => __( 'Use as featured image', 'great-day-improvements' ),
			'insert_into_item'      => __( 'Insert into Testimonial', 'great-day-improvements' ),
			'uploaded_to_this_item' => __( 'Uploaded to this Testimonial', 'great-day-improvements' ),
			'items_list'            => __( 'Testimonials list', 'great-day-improvements' ),
			'items_list_navigation' => __( 'Testimonials list navigation', 'great-day-improvements' ),
			'filter_items_list'     => __( 'Filter Testimonials list', 'great-day-improvements' ),
		);
		$args   = array(
			'label'               => __( 'Testimonial', 'great-day-improvements' ),
			'description'         => __( 'The Testimonials', 'great-day-improvements' ),
			'labels'              => $labels,
			'menu_icon'           => 'dashicons-testimonial',
			'supports'            => array(
				'title',
				'revisions',
				'author',
				'custom-fields',
			),
			'taxonomies'          => array(),
			'public'              => true,
			'show_ui'             => true,
			'show_in_menu'        => true,
			'menu_position'       => 6,
			'show_in_admin_bar'   => true,
			'show_in_nav_menus'   => true,
			'can_export'          => true,
			'has_archive'         => false,
			'hierarchical'        => false,
			'exclude_from_search' => false,
			'show_in_rest'        => true,
			'publicly_queryable'  => false,
			'capability_type'     => 'post',
		);

		register_post_type( 'testimonial', $args );
	}

	/**
	 * Register Custom Post Type Featured Project.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function register_featured_projects_cpt() {

		$labels = array(
			'name'                  => _x( 'Featured Projects', 'Post Type General Name', 'great-day-improvements' ),
			'singular_name'         => _x( 'Featured Project', 'Post Type Singular Name', 'great-day-improvements' ),
			'menu_name'             => _x( 'Featured Projects', 'Admin Menu text', 'great-day-improvements' ),
			'name_admin_bar'        => _x( 'Featured Project', 'Add New on Toolbar', 'great-day-improvements' ),
			'archives'              => __( 'Featured Project Archives', 'great-day-improvements' ),
			'attributes'            => __( 'Featured Project Attributes', 'great-day-improvements' ),
			'parent_item_colon'     => __( 'Parent Featured Project:', 'great-day-improvements' ),
			'all_items'             => __( 'All Featured Projects', 'great-day-improvements' ),
			'add_new_item'          => __( 'Add New Featured Project', 'great-day-improvements' ),
			'add_new'               => __( 'Add New', 'great-day-improvements' ),
			'new_item'              => __( 'New Featured Project', 'great-day-improvements' ),
			'edit_item'             => __( 'Edit Featured Project', 'great-day-improvements' ),
			'update_item'           => __( 'Update Featured Project', 'great-day-improvements' ),
			'view_item'             => __( 'View Featured Project', 'great-day-improvements' ),
			'view_items'            => __( 'View Featured Projects', 'great-day-improvements' ),
			'search_items'          => __( 'Search Featured Project', 'great-day-improvements' ),
			'not_found'             => __( 'Not found', 'great-day-improvements' ),
			'not_found_in_trash'    => __( 'Not found in Trash', 'great-day-improvements' ),
			'featured_image'        => __( 'Featured Image', 'great-day-improvements' ),
			'set_featured_image'    => __( 'Set featured image', 'great-day-improvements' ),
			'remove_featured_image' => __( 'Remove featured image', 'great-day-improvements' ),
			'use_featured_image'    => __( 'Use as featured image', 'great-day-improvements' ),
			'insert_into_item'      => __( 'Insert into Featured Project', 'great-day-improvements' ),
			'uploaded_to_this_item' => __( 'Uploaded to this Featured Project', 'great-day-improvements' ),
			'items_list'            => __( 'Featured Projects list', 'great-day-improvements' ),
			'items_list_navigation' => __( 'Featured Projects list navigation', 'great-day-improvements' ),
			'filter_items_list'     => __( 'Filter Featured Projects list', 'great-day-improvements' ),
		);
		$args   = array(
			'label'               => __( 'Featured Project', 'great-day-improvements' ),
			'description'         => __( 'The Featured Projects', 'great-day-improvements' ),
			'labels'              => $labels,
			'menu_icon'           => 'dashicons-category',
			'supports'            => array(
				'title',
				'editor',
				'excerpt',
				'thumbnail',
				'revisions',
				'author',
				'custom-fields',
			),
			'taxonomies'          => array(),
			'public'              => true,
			'show_ui'             => true,
			'show_in_menu'        => true,
			'menu_position'       => 6,
			'show_in_admin_bar'   => true,
			'show_in_nav_menus'   => true,
			'can_export'          => true,
			'has_archive'         => false,
			'hierarchical'        => false,
			'exclude_from_search' => false,
			'show_in_rest'        => true,
			'publicly_queryable'  => true,
			'capability_type'     => 'post',
			'rewrite'             => array( 
				'slug'       => 'home-advice/projects',
				'with_front' => false,
			),
		);

		register_post_type( 'projects', $args );
	}

	/**
	 * Register Custom Post Type Guide.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function register_guides_cpt() {

		$labels = array(
			'name'                  => _x( 'Guides', 'Post Type General Name', 'great-day-improvements' ),
			'singular_name'         => _x( 'Guide', 'Post Type Singular Name', 'great-day-improvements' ),
			'menu_name'             => _x( 'Guides', 'Admin Menu text', 'great-day-improvements' ),
			'name_admin_bar'        => _x( 'Guide', 'Add New on Toolbar', 'great-day-improvements' ),
			'archives'              => __( 'Guide Archives', 'great-day-improvements' ),
			'attributes'            => __( 'Guide Attributes', 'great-day-improvements' ),
			'parent_item_colon'     => __( 'Parent Guide:', 'great-day-improvements' ),
			'all_items'             => __( 'All Guides', 'great-day-improvements' ),
			'add_new_item'          => __( 'Add New Guide', 'great-day-improvements' ),
			'add_new'               => __( 'Add New', 'great-day-improvements' ),
			'new_item'              => __( 'New Guide', 'great-day-improvements' ),
			'edit_item'             => __( 'Edit Guide', 'great-day-improvements' ),
			'update_item'           => __( 'Update Guide', 'great-day-improvements' ),
			'view_item'             => __( 'View Guide', 'great-day-improvements' ),
			'view_items'            => __( 'View Guides', 'great-day-improvements' ),
			'search_items'          => __( 'Search Guide', 'great-day-improvements' ),
			'not_found'             => __( 'Not found', 'great-day-improvements' ),
			'not_found_in_trash'    => __( 'Not found in Trash', 'great-day-improvements' ),
			'featured_image'        => __( 'Featured Image', 'great-day-improvements' ),
			'set_featured_image'    => __( 'Set featured image', 'great-day-improvements' ),
			'remove_featured_image' => __( 'Remove featured image', 'great-day-improvements' ),
			'use_featured_image'    => __( 'Use as featured image', 'great-day-improvements' ),
			'insert_into_item'      => __( 'Insert into Guide', 'great-day-improvements' ),
			'uploaded_to_this_item' => __( 'Uploaded to this Guide', 'great-day-improvements' ),
			'items_list'            => __( 'Guides list', 'great-day-improvements' ),
			'items_list_navigation' => __( 'Guides list navigation', 'great-day-improvements' ),
			'filter_items_list'     => __( 'Filter Guides list', 'great-day-improvements' ),
		);
		$args   = array(
			'label'               => __( 'Guide', 'great-day-improvements' ),
			'description'         => __( 'The Guides', 'great-day-improvements' ),
			'labels'              => $labels,
			'menu_icon'           => 'dashicons-book',
			'supports'            => array(
				'title',
				'editor',
				'excerpt',
				'thumbnail',
				'revisions',
				'author',
				'custom-fields',
			),
			'taxonomies'          => array(),
			'public'              => true,
			'show_ui'             => true,
			'show_in_menu'        => true,
			'menu_position'       => 6,
			'show_in_admin_bar'   => true,
			'show_in_nav_menus'   => true,
			'can_export'          => true,
			'has_archive'         => false,
			'hierarchical'        => false,
			'exclude_from_search' => false,
			'show_in_rest'        => true,
			'publicly_queryable'  => true,
			'capability_type'     => 'post',
			'rewrite'             => array( 
				'slug'       => 'home-advice/guides',
				'with_front' => false,
			),
		);

		register_post_type( 'guides', $args );
	}

	/**
	 * Adds custom rewrite rules for the post to add 'home-advice/blogs' URL structure.
	 */
	public function gdi_post_rewrite_rules() {
		
		add_rewrite_rule(
			'home-advice\/blogs/([^/]+)/?$',
			'index.php?name=$matches[1]',
			'top'
		);
	}

	/**
	 * Filters the permalink structure for posts.
	 *
	 * This function modifies the permalink structure for posts of type 'post',
	 * replacing the home URL with a custom path.
	 *
	 * @param string $permalink The original permalink.
	 * @param WP_Post $post The post object.
	 * @return string The modified permalink.
	 */
	public function gdi_post_permalink_structure( $permalink, $post ) {
		if ( 'post' === $post->post_type ) {
			return str_replace(
				home_url('/'),
				home_url('/home-advice/blogs/'),
				$permalink
			);
		}
		return $permalink;
	}
}

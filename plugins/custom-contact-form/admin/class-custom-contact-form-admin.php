<?php

/**
 * The admin-specific functionality of the plugin.
 *
 * @link       https://www.multidots.com
 * @since      1.0.0
 *
 * @package    Custom_Contact_Form
 * @subpackage Custom_Contact_Form/admin
 */

/**
 * The admin-specific functionality of the plugin.
 *
 * Defines the plugin name, version, and two examples hooks for how to
 * enqueue the admin-specific stylesheet and JavaScript.
 *
 * @package    Custom_Contact_Form
 * @subpackage Custom_Contact_Form/admin
 * @author     Multidots <support@multidots.com>
 */
class Custom_Contact_Form_Admin {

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
	 * @param      string $plugin_name       The name of this plugin.
	 * @param      string $version    The version of this plugin.
	 */
	public function __construct( $plugin_name, $version ) {

		include plugin_dir_path( __FILE__ ) . 'partials/custom-contact-form-admin-display.php';
		
		$this->plugin_name = $plugin_name;
		$this->version     = $version;
		add_action( 'init', array( $this, 'ccf_register_custom_post_type_taxonomy' ) );
		add_action( 'admin_init', array( $this, 'ccf_option_settings' ) );
		add_action( 'add_meta_boxes', array( $this, 'ccf_editor_meta_boxes' ) );
		add_action( 'admin_menu', array( $this, 'ccf_submenu_page' ) );
	}

	/**
	 * Register the stylesheets for the admin area.
	 *
	 * @since    1.0.0
	 */
	public function enqueue_styles() {

		/**
		 * This function is provided for demonstration purposes only.
		 *
		 * An instance of this class should be passed to the run() function
		 * defined in Custom_Contact_Form_Loader as all of the hooks are defined
		 * in that particular class.
		 *
		 * The Custom_Contact_Form_Loader will then create the relationship
		 * between the defined hooks and the functions defined in this
		 * class.
		 */

		wp_enqueue_style( $this->plugin_name, plugin_dir_url( __FILE__ ) . 'css/custom-contact-form-admin.css', array(), $this->version, 'all' );
		wp_enqueue_style( 'form-builder.css', plugin_dir_url( __FILE__ ) . 'css/form-builder.css', array(), $this->version, 'all' );
	}

	/**
	 * Register the JavaScript for the admin area.
	 *
	 * @since    1.0.0
	 */
	public function enqueue_scripts() {

		/**
		 * This function is provided for demonstration purposes only.
		 *
		 * An instance of this class should be passed to the run() function
		 * defined in Custom_Contact_Form_Loader as all of the hooks are defined
		 * in that particular class.
		 *
		 * The Custom_Contact_Form_Loader will then create the relationship
		 * between the defined hooks and the functions defined in this
		 * class.
		 */

		wp_enqueue_script( $this->plugin_name, plugin_dir_url( __FILE__ ) . 'js/custom-contact-form-admin.js', array( 'jquery' ), $this->version, false );

		global $post;
		wp_enqueue_script( 'form-builder-js', plugin_dir_url( __FILE__ ) . 'form-builder/build/bundle.js', array( 'jquery', 'wp-element' ), '1.0.2', true );
		if ( isset( $post ) ) {
			wp_localize_script(
				'form-builder-js',
				'formBuilderObj',
				array(
					'postID'  => $post->ID,
					'restURL' => get_site_url(),
				)
			);
		}
		wp_enqueue_script( 'form-setup-js', plugin_dir_url( __FILE__ ) . 'js/form-setup.js', array( 'jquery' ), $this->version, true );
		wp_localize_script(
			'form-setup-js',
			'formObj',
			array(
				'ajaxurl' => admin_url( 'admin-ajax.php' ),
			)
		);
	}

	/**
	 * Register custom postype for contact form.
	 */
	public function ccf_register_custom_post_type_taxonomy() {

		$ccf_settings = get_option( 'ccf_settings' );

		// Register custom post type.
		$contact_forms_labels = array(
			'name'               => _x( 'Forms', 'Post Type General Name', 'custom-contact-form' ),
			'singular_name'      => _x( 'Form', 'Post Type Singular Name', 'custom-contact-form' ),
			'menu_name'          => __( 'Forms', 'custom-contact-form' ),
			'parent_item_colon'  => __( 'Parent Form', 'custom-contact-form' ),
			'all_items'          => __( 'All Forms', 'custom-contact-form' ),
			'view_item'          => __( 'View Form', 'custom-contact-form' ),
			'add_new_item'       => __( 'Create Form', 'custom-contact-form' ),
			'add_new'            => __( 'Add Form', 'custom-contact-form' ),
			'edit_item'          => __( 'Edit Form', 'custom-contact-form' ),
			'update_item'        => __( 'Update Form', 'custom-contact-form' ),
			'search_items'       => __( 'Search Form', 'custom-contact-form' ),
			'not_found'          => __( 'Not Found', 'custom-contact-form' ),
			'not_found_in_trash' => __( 'Not found in Trash', 'custom-contact-form' ),
		);

		$contact_forms_args = array(
			'label'               => __( 'Form', 'custom-contact-form' ),
			'description'         => __( 'Form', 'custom-contact-form' ),
			'labels'              => $contact_forms_labels,
			'supports'            => array( 'title', 'author', 'revisions' ),
			'hierarchical'        => false,
			'public'              => false,
			'show_ui'             => true,
			'show_in_menu'        => true,
			'show_in_nav_menus'   => true,
			'show_in_admin_bar'   => true,
			'menu_position'       => 5,
			'can_export'          => true,
			'has_archive'         => true,
			'exclude_from_search' => false,
			'publicly_queryable'  => false,
			'capability_type'     => 'page',
			'menu_icon'           => 'dashicons-media-text',
			'show_in_rest'        => true,
		);
		register_post_type( 'contact-forms', $contact_forms_args );

		if ( isset( $ccf_settings['save_leads'] ) && 'true' === $ccf_settings['save_leads'] ) {

			// Form lead custom post type.
			$form_submission_labels = array(
				'name'               => _x( 'Form Leads', 'Post Type General Name', 'custom-contact-form' ),
				'singular_name'      => _x( 'Form Lead', 'Post Type Singular Name', 'custom-contact-form' ),
				'menu_name'          => __( 'Form Leads', 'custom-contact-form' ),
				'parent_item_colon'  => __( 'Parent Lead', 'custom-contact-form' ),
				'all_items'          => __( 'All Form Leads', 'custom-contact-form' ),
				'view_item'          => __( 'View Form Lead', 'custom-contact-form' ),
				'add_new_item'       => __( 'Create Form Lead', 'custom-contact-form' ),
				'add_new'            => __( 'Add Form Lead', 'custom-contact-form' ),
				'edit_item'          => __( 'Edit Form Lead', 'custom-contact-form' ),
				'update_item'        => __( 'Update Contact Lead', 'custom-contact-form' ),
				'search_items'       => __( 'Search Contact Lead', 'custom-contact-form' ),
				'not_found'          => __( 'Not Found', 'custom-contact-form' ),
				'not_found_in_trash' => __( 'Not found in Trash', 'custom-contact-form' ),
			);

			$form_submission_args = array(
				'label'               => __( 'Form Lead', 'custom-contact-form' ),
				'description'         => __( 'Form Lead', 'custom-contact-form' ),
				'labels'              => $form_submission_labels,
				'supports'            => array( 'title' ),
				'hierarchical'        => false,
				'public'              => false,
				'show_ui'             => true,
				'show_in_menu'        => true,
				'show_in_nav_menus'   => true,
				'show_in_admin_bar'   => true,
				'menu_position'       => 5,
				'can_export'          => true,
				'has_archive'         => true,
				'exclude_from_search' => true,
				'publicly_queryable'  => false,
				'capability_type'     => 'page',
				'menu_icon'           => 'dashicons-media-text',
				'show_in_rest'        => false,
			);
			register_post_type( 'contact-form-leads', $form_submission_args );
		}

		// Register custom taxonomy.
		$labels = array(
			'name'              => _x( 'Categories', 'taxonomy general name', 'custom-contact-form' ),
			'singular_name'     => _x( 'Category', 'taxonomy singular name', 'custom-contact-form' ),
			'search_items'      => __( 'Search Categories', 'custom-contact-form' ),
			'all_items'         => __( 'All Categories', 'custom-contact-form' ),
			'parent_item'       => __( 'Parent Category', 'custom-contact-form' ),
			'parent_item_colon' => __( 'Parent Category:', 'custom-contact-form' ),
			'edit_item'         => __( 'Edit Category', 'custom-contact-form' ),
			'update_item'       => __( 'Update Category', 'custom-contact-form' ),
			'add_new_item'      => __( 'Add New Category', 'custom-contact-form' ),
			'new_item_name'     => __( 'New Category Name', 'custom-contact-form' ),
			'menu_name'         => __( 'Category', 'custom-contact-form' ),
		);
		$args   = array(
			'labels'             => $labels,
			'description'        => __( 'Category', 'custom-contact-form' ),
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
		register_taxonomy( 'contact_category', array( 'contact-forms' ), $args );
	}

	/**
	 * Register custom meta box.
	 */
	public function ccf_editor_meta_boxes() {
		add_meta_box( 'custom_contact_form', __( 'Contact Form', 'custom-contact-form' ), array( $this, 'contact_form_callback' ), 'contact-forms', 'normal', 'high' );
		add_meta_box( 'contact_form_lead', __( 'Contact Details', 'custom-contact-form' ), 'ccf_lead_details_metabox_callback', 'contact-form-leads', 'normal', 'high' );
	}

	/**
	 * Function for Contact Form Fields metabox
	 */
	public function contact_form_callback() {
		?>
		<script>jQuery('body').addClass('contact-form-body');</script>
		<div id="contact-form-wrap" class="contact-form-wrap"></div>
		<?php
	}

	/**
	 * Add submenu page for settings.
	 */
	public function ccf_submenu_page() {
		add_submenu_page(
			'edit.php?post_type=contact-forms',
			__( 'Settings', 'custom-contact-form' ),
			__( 'Settings', 'custom-contact-form' ),
			'manage_options',
			'contact_form_settings',
			array( $this, 'ccf_settings_callback' )
		);
	}

	/**
	 * Contact form settings callback.
	 */
	public function ccf_settings_callback() {
		?>
		<div class="wrap">
			<h1><?php esc_html_e( 'Custom Contact Form Settings', 'custom-contact-form' ); ?></h1>
			<form action='options.php' enctype="multipart/form-data" method='post'> 
			<?php
				settings_fields( 'custom-contact-form-setting' );
				do_settings_sections( 'custom-contact-form' );
				submit_button();
			?>
			</form>
		</div>
		<?php
	}

	/**
	 * Added settings.
	 */
	public function ccf_option_settings() {
		register_setting( 'custom-contact-form-setting', 'ccf_settings' );
		add_settings_section( 'ccf-settings-section', __( 'General Settings', 'custom-contact-form' ), '__return_empty_string', 'custom-contact-form' );
		add_settings_field(
			'google_captcha_sitekey',
			__( 'Google Captcha Sitekey:', 'custom-contact-form' ),
			array( $this, 'add_field' ),
			'custom-contact-form',
			'ccf-settings-section',
			array(
				'type'  => 'text',
				'name'  => 'ccf_settings[google_captcha_sitekey]',
				'value' => 'google_captcha_sitekey',
			)
		);
		add_settings_field(
			'google_captcha_secretkey',
			__( 'Google Captcha Secretkey:', 'custom-contact-form' ),
			array( $this, 'add_field' ),
			'custom-contact-form',
			'ccf-settings-section',
			array(
				'type'  => 'text',
				'name'  => 'ccf_settings[google_captcha_secretkey]',
				'value' => 'google_captcha_secretkey',
			)
		);
		add_settings_field(
			'captcha_error_msg',
			__( 'Google Captcha Error Message', 'custom-contact-form' ),
			array( $this, 'add_field' ),
			'custom-contact-form',
			'ccf-settings-section',
			array(
				'type'  => 'textarea',
				'name'  => 'ccf_settings[captcha_error_msg]',
				'value' => 'captcha_error_msg',
			)
		);
		add_settings_field(
			'save_leads',
			__( 'Save Contact Form Lead?', 'custom-contact-form' ),
			array( $this, 'add_field' ),
			'custom-contact-form',
			'ccf-settings-section',
			array(
				'id'    => 'save-leads',
				'type'  => 'checkbox',
				'name'  => 'ccf_settings[save_leads]',
				'value' => 'save_leads',
				'task'  => 'Yes/No',
			)
		);
	}

	/**
	 * Added field for settings.
	 *
	 * @param mixed $args Args.
	 */
	public function add_field( $args ) {
		$options = get_option( 'ccf_settings' );

		switch ( $args['type'] ) {
			case 'text':
				$this->text_callback( $args, $options );
				break;
			case 'select':
				$this->selectbox_callback( $args, $options );
				break;
			case 'textarea':
				$this->textarea_callback( $args, $options );
				break;
			case 'checkbox':
				$this->checkbox_callback( $args, $options );
				break;
		}
	}

	/**
	 * Callback function for text field.
	 *
	 * @param mixed $args Args.
	 * @param mixed $options Options.
	 */
	public function text_callback( $args, $options ) {
		?>
		<input type="<?php echo esc_attr( $args['type'] ); ?>" size="50" name="<?php echo esc_attr( $args['name'] ); ?>" value="<?php echo isset( $options[ $args['value'] ] ) ? esc_attr( $options[ $args['value'] ] ) : ''; ?>" />
		<?php
	}

	/**
	 * Generate Select Box.
	 *
	 * @param  array $args Field argument.
	 * @param  array $options option values.
	 * @return void
	 * @since 1.0.0
	 */
	public function selectbox_callback( $args, $options ) {
		$select_options = $args['options'];
		?>
		<select name="<?php echo esc_attr( $args['name'] ); ?>" value="<?php echo isset( $options[ $args['value'] ] ) ? esc_attr( $options[ $args['value'] ] ) : ''; ?>">
			<?php
			foreach ( $select_options as $key => $value ) :
				?>
				<option value="<?php echo esc_attr( $key ); ?>" <?php selected( $options[ $args['value'] ], $key ); ?>><?php echo esc_html( $value ); ?></option>
				<?php
				endforeach;
			?>
		</select>
		<?php
	}

	/**
	 * Generate textarea.
	 *
	 * @param  array $args Field argument.
	 * @param  array $options option values.
	 * @return void
	 * @since 1.0.0
	 */
	public function textarea_callback( $args, $options ) {
		?>
		<textarea type="<?php echo esc_attr( $args['type'] ); ?>" name="<?php echo esc_attr( $args['name'] ); ?>" rows="8" cols="50"><?php echo isset( $options[ $args['value'] ] ) ? esc_html( $options[ $args['value'] ] ) : ''; ?></textarea>
		<?php
	}

	/**
	 * Generate Checkbox.
	 *
	 * @param  array $args Field argument.
	 * @param  array $options option values.
	 * @return void
	 * @since 1.0.0
	 */
	public function checkbox_callback( $args, $options ) {
		?>
		<input id="<?php echo esc_attr( $args['id'] ); ?>" type="<?php echo esc_attr( $args['type'] ); ?>" name="<?php echo esc_attr( $args['name'] ); ?>" value="true" <?php checked( 'true', isset( $options[ $args['value'] ] ) ? $options[ $args['value'] ] : '' ); ?>>
		<label for="<?php echo esc_attr( $args['id'] ); ?>"><?php echo esc_html( $args['task'] ); ?></label>
		<?php
	}
}

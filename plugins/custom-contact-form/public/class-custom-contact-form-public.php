<?php
/**
 * The public-facing functionality of the plugin.
 *
 * @link       https://www.multidots.com
 * @since      1.0.0
 *
 * @package    Custom_Contact_Form
 * @subpackage Custom_Contact_Form/public
 */

/**
 * The public-facing functionality of the plugin.
 *
 * Defines the plugin name, version, and two examples hooks for how to
 * enqueue the public-facing stylesheet and JavaScript.
 *
 * @package    Custom_Contact_Form
 * @subpackage Custom_Contact_Form/public
 * @author     Multidots <support@multidots.com>
 */
class Custom_Contact_Form_Public {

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
	 * @param      string $plugin_name       The name of the plugin.
	 * @param      string $version    The version of this plugin.
	 */
	public function __construct( $plugin_name, $version ) {

		$this->plugin_name = $plugin_name;
		$this->version     = $version;
	}

	/**
	 * Register the stylesheets for the public-facing side of the site.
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
		if ( has_block( 'custom-contact-form/contact-form', get_post() ) ) {
			wp_enqueue_style( 'jquery-ui', plugin_dir_url( __DIR__ ) . 'assets/library/css/jquery-ui.css', array(), '1.12.1', 'all' );
			wp_enqueue_style( $this->plugin_name, plugin_dir_url( __FILE__ ) . 'css/custom-contact-form-public.css', array(), $this->version, 'all' );
		}
	}

	/**
	 * Register the JavaScript for the public-facing side of the site.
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
        wp_enqueue_script('jquery-ui-datepicker');
		if ( has_block( 'custom-contact-form/contact-form', get_post() ) ) {
			
			wp_enqueue_script( 'jquery-validate-min', plugin_dir_url( __FILE__ ) . 'js/jquery.validate.min.js', array(), '3.0.5', true );

			wp_enqueue_script( $this->plugin_name, plugin_dir_url( __FILE__ ) . 'js/custom-contact-form-public.js', array( 'jquery', 'jquery-validate-min' ), '3.0.6', false );

			$ccf_settings 	= get_option( 'ccf_settings' );
			$site_key     	= isset( $ccf_settings['google_captcha_sitekey'] ) ? $ccf_settings['google_captcha_sitekey'] : '';

			// Retrieve the title as a string for the current post
			$page_title = get_the_title();

			$localize_data 	= array(
				'captcha_key' 	=> $site_key,
				'select2_css' 	=> plugin_dir_url( __DIR__ ) . 'assets/library/css/select2.min.css',
				'select2_js'  	=> plugin_dir_url( __DIR__ ) . 'assets/library/js/select2.min.js',
				'ajaxUrl'  		=> admin_url( 'admin-ajax.php' ),
				'page_title'   	=> $page_title,
				'ajax_nonce'   	=> wp_create_nonce( 'ajax_nonce' ),
			);
			wp_localize_script( $this->plugin_name, 'ccf_settings', $localize_data );
		}
	}
}

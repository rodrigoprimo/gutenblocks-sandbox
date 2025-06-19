<?php
/**
 * The settings-sections-fields-specific functionality of the plugin.
 *
 * Defines the plugin name, version, and two examples hooks for how to
 * enqueue the settings-sections-fields-specific stylesheet and JavaScript.
 *
 * @package    better-by-default
 * @author     Multidots <info@multidots.com>
 */

namespace BetterByDefault\Inc;

use BetterByDefault\Inc\Traits\Singleton;
use BetterByDefault\Inc\Setting_Fields\Miscellaneous_Settings;
use BetterByDefault\Inc\Setting_Fields\About_Settings;
use BetterByDefault\Inc\Setting_Fields\Simplify_Settings;
use BetterByDefault\Inc\Setting_Fields\Protect_Settings;
use BetterByDefault\Inc\Setting_Fields\Performance_Settings;
use BetterByDefault\Inc\Setting_Fields\Personalize_Settings;
/**
 * Settings_Sections_Fields class file.
 */
class Settings_Sections_Fields {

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

		$this->setup_settings_page_hooks();
	}
	/**
	 * Function is used to define setup_settings_page hooks.
	 *
	 * @since   1.0.0
	 */
	public function setup_settings_page_hooks() {

		add_action( 'admin_init', array( $this, 'better_by_default_admin_site_enhancements_init' ) );
		add_action( 'admin_menu', array( $this, 'better_by_default_add_plugin_page' ) );
	}

	/**
	 * Function is used to create plugin page
	 */
	public function better_by_default_add_plugin_page() {

		add_menu_page(
			__( 'Better By Default', 'better-by-default' ), // page_title.
			__( 'Better By Default', 'better-by-default' ), // menu_title.
			'manage_options', // capability.
			'better-by-default-settings', // menu_slug.
			array( $this, 'create_admin_site_enhancements_page' ), // callback function.
			BETTER_BY_DEFAULT_URL . 'assets/src/images/BBD-icon.svg', // icon_url.
			2 // position.
		);
	}

	/**
	 * Function is used register settings.
	 */
	public function better_by_default_admin_site_enhancements_init() {

		// Register Miscellaneous settings.
		register_setting(
			'better_by_default_option_group', // option_group.
			'better_by_default_miscellaneous_option', // option_name.
		);

		// Register Simplify settings.
		register_setting(
			'better_by_default_option_group', // option_group.
			'better_by_default_simplify_option', // option_name.
		);

		// Register Personalize settings.
		register_setting(
			'better_by_default_option_group', // option_group.
			'better_by_default_personalize_option', // option_name.
		);

		// Register Performance settings.
		register_setting(
			'better_by_default_option_group', // option_group.
			'better_by_default_performance_option', // option_name.
		);

		// Register Protect settings.
		register_setting(
			'better_by_default_option_group', // option_group.
			'better_by_default_protect_option', // option_name.
		);

		// Add Settings Section.
		add_settings_section(
			'better_by_default_setting_section', // id.
			'', // title.
			'', // callback.
			'better-by-default-setting-page' // page.
		);

		require_once BETTER_BY_DEFAULT_DIR . 'includes/classes/setting-fields/class-miscellaneous-settings.php';
		$miscellaneous = new Miscellaneous_Settings();
		$miscellaneous->better_by_default_miscellaneous_page_init();

		require_once BETTER_BY_DEFAULT_DIR . 'includes/classes/setting-fields/class-about-settings.php';
		$about = new About_Settings();
		$about->better_by_default_about_page_init();

		require_once BETTER_BY_DEFAULT_DIR . 'includes/classes/setting-fields/class-simplify-settings.php';
		$simplify = new Simplify_Settings();
		$simplify->better_by_default_simplify_page_init();

		require_once BETTER_BY_DEFAULT_DIR . 'includes/classes/setting-fields/class-personalize-settings.php';
		$personalize = new Personalize_Settings();
		$personalize->better_by_default_personalize_page_init();

		require_once BETTER_BY_DEFAULT_DIR . 'includes/classes/setting-fields/class-protect-settings.php';
		$protect = new Protect_Settings();
		$protect->better_by_default_protect_page_init();

		require_once BETTER_BY_DEFAULT_DIR . 'includes/classes/setting-fields/class-performance-settings.php';
		$performance = new Performance_Settings();
		$performance->better_by_default_performance_page_init();
	}


	/**
	 * Function is used to create admin page.
	 */
	public function create_admin_site_enhancements_page() {
		?>
		<span><?php settings_errors( '', false, true ); ?></span>
		<div id="better-by-default-header" class="better-by-default-header" style="position: static; width: auto;">
			<div class="better-by-default-header-left">
				<!-- <img src="logo.png" class="better-by-default-icon"> -->
				<a href="#" target="_blank" class="main-logo"> <img src="<?php echo esc_url( BETTER_BY_DEFAULT_URL . 'assets/src/images/BBD.svg' ); ?>" width="130" height="75" class="better-by-default-logo" alt="md logo" /> </a>
				<a href="#" target="_blank" class="main-logo mobile-logo"> <img src="<?php echo esc_url( BETTER_BY_DEFAULT_URL . 'assets/src/images/BBD-icon.svg' ); ?>" width="130" height="75" class="better-by-default-logo mobile-logo-img" alt="md logo" /> </a>
				<!-- <h1 class="better-by-default-heading">
					Better By Default
				</h1> -->
				<div class="header-tab-more">
					<span class="bbd-tab bbd-more-tab"><i class="bbd-icon bbd-icon-more"></i>More Tools <i class="bbd-icon bbd-icon-dropdown"></i></span>
					<ul class="header-dd">
						<li>
							<a class="bbd-tab bbd-header-tab-bbd-tools bbd-tab__reset" href="#">Default Settings</a>
						</li>
					</ul>
				</div>
			</div>
			<div class="better-by-default-header-right">
				<a class="button button-primary better-by-default-save-button">Save Changes</a>
				<div class="better-by-default-saving-changes" style="display:none;"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#2271b1" d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z" opacity=".25"></path><path fill="#2271b1" d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z"><animateTransform attributeName="transform" dur="0.75s" repeatCount="indefinite" type="rotate" values="0 12 12;360 12 12"></animateTransform></path></svg></div>
				<div class="better-by-default-changes-saved" style="display:none;"><svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24"><path fill="seagreen" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2zM9.29 16.29L5.7 12.7a.996.996 0 1 1 1.41-1.41L10 14.17l6.88-6.88a.996.996 0 1 1 1.41 1.41l-7.59 7.59a.996.996 0 0 1-1.41 0z"></path></svg></div>
				<a href="https://www.multidots.com/" target="_blank" class="md-logo"> <img src="<?php echo esc_url( BETTER_BY_DEFAULT_URL . 'assets/src/images/MD-Logo.svg' ); ?>" width="130" height="75" class="better-by-default-logo" alt="md logo" /> </a>
			</div>
		</div>	
		<form action='options.php' enctype="multipart/form-data" method='post'>
			<div class="main-better-by-default-wrap">
				<div class="main-bbd-desc">
					<p>Make WordPress simpler, personalized, optimized, and secure—right out of the box. Better by default, for a better experience. Improve site efficiency and user interactions effortlessly, ensuring that every aspect of WordPress works for you, not against you. Embrace a cleaner, faster, and more reliable WordPress without the hassle.</p>
				</div>
				<div class="tabs">
					<header class="tab-buttons">
						<button class="tab-button" data-tab="simplify">
							<span>Simplify</span>
						</button>
						<button class="tab-button" data-tab="personalize">
							<span>Personalize</span>
						</button>
						<button class="tab-button" data-tab="performance">
							<span>Performance</span>
						</button>
						<button class="tab-button" data-tab="protect">
							<span>Protect</span>
						</button>
						<button class="tab-button" data-tab="miscellaneous">
							<span>Miscellaneous</span>
						</button>
						<button class="tab-button" data-tab="about">
							<span>About</span>
						</button>
					</header>
					<div class="tab-contents">
						<div class="tab-content" data-tab="simplify">
							<section class="better-by-default-fields fields-simplify">
								<table class="form-table" role="presentation">
									<tbody></tbody>
								</table>
							</section>
						</div>
						<div class="tab-content" data-tab="personalize">
							<section class="better-by-default-fields fields-personalize">
								<table class="form-table" role="presentation">
									<tbody></tbody>
								</table>
							</section>
						</div>
						<div class="tab-content" data-tab="performance">
							<section class="better-by-default-fields fields-performance">
								<table class="form-table" role="presentation">
									<tbody></tbody>
								</table>
							</section>
						</div>
						<div class="tab-content" data-tab="protect">
							<section class="better-by-default-fields fields-protect">
								<table class="form-table" role="presentation">
									<tbody></tbody>
								</table>
							</section>
						</div>
						<div class="tab-content" data-tab="miscellaneous">
							<section class="better-by-default-fields fields-miscellaneous"> 
								<table class="form-table" role="presentation">
									<tbody></tbody>
								</table>
							</section>
						</div>
						<div class="tab-content" data-tab="about">
							<section class="better-by-default-fields fields-about"> 
								<table class="form-table" role="presentation">
									<tbody></tbody>
								</table>
							</section>
						</div>
						<div class="tab-loader"><div class="loader"></div></div>
					</div>
					<div style="display:none">
						<?php
							settings_fields( 'better_by_default_option_group' );
							do_settings_sections( 'better-by-default-setting-page' );
							submit_button(
								__( 'Save Changes', 'better-by-default' ),
								'primary',
								'submit',
								true,
								array(
									'id' => 'better-by-default-submit',
								)
							);

						?>
					</div>
				</div>
				<div class="bbd-bottom">
					<p><?php echo wp_kses_post( __( 'Crafted by the experts at <a href="https://www.multidots.com/" target="_blank">Multidots</a>, designed for professionals who build with WordPress.', 'better-by-default' ) ); ?></p>
				</div>
			</div>
		</form>
		<?php
	}
}

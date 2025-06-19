<?php
/**
 * Plugin Name: GDI Site Wizard
 * Plugin URI:  https://www.multidots.com/
 * Description: Setup site through the site wizard
 * Author:      Multidots
 * Author URI:  https://www.multidots.com/
 * Version:     1.0
 * License:     GPLv3
 * Text Domain: gdi-wizard
 * Domain Path: languages
 *
 * Copyright (c) 2020 Multidots (email : info@multidots.com)
 *
 * @author Multidots <info@multidots.com>
 * @version 1.0.0
 */

defined( 'ABSPATH' ) || die;

/**
 * GDI Admin Menu
 */
define( 'GDI_ADMIN_MENU_TITLE', 'GDI Settings' );
define( 'GDI_ADMIN_MENU_SLUG', 'general-settings' );
define( 'GDI_FILE', __FILE__ );
define( 'GDI_PATH', plugin_dir_path( GDI_FILE ) );
define( 'GDI_URL', plugin_dir_url( GDI_FILE ) );
define( 'GDI_BASENAME', plugin_basename( __FILE__ ) );


add_action( 'plugins_loaded', 'gdi_site_wizard_init' );

/**
 * Initialise base class file.
 *
 * @return void
 *
 * @since 1.0.0
 */
function gdi_site_wizard_init() {

	require_once GDI_PATH . 'includes/class-gdi-site-wizard.php';

	GDI_Site_Wizard::get_instance();
}

/**
 * Runs on plugin activation
 *
 * @return void
 */
function gdi_wizard_install() {
}

register_activation_hook( __FILE__, 'gdi_wizard_install' );
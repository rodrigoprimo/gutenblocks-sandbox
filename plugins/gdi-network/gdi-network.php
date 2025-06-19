<?php
/**
 * Plugin Name: GDI Network
 * Plugin URI:  https://www.multidots.com/
 * Description: This plugin is for setting fields.
 * Author:      Multidots
 * Author URI:  https://www.multidots.com/
 * Version:     1.0
 * License:     GPLv3
 * Text Domain: gdi-network
 * Domain Path: languages
 *
 * Copyright (c) 2020 Multidots (email : info@multidots.com)
 *
 * @author Multidots <info@multidots.com>
 * @version 1.0.0
 */

defined( 'ABSPATH' ) || die;

/** Paths. */
define( 'GDI_NETWORK_FILE', __FILE__ );
define( 'GDI_NETWORK_URL', plugin_dir_url( GDI_NETWORK_FILE ) );

/** Versions. */
define( 'GDI_NETWORK_VERSION', '1.0.0' );

if ( ! defined( 'GDI_MAIN_SITE_ID' ) ) {
	define( 'GDI_MAIN_SITE_ID', 2 );
}

require_once plugin_dir_path( __FILE__ ) . 'includes/class-gdi-network.php';
GDI_Network::get_instance();
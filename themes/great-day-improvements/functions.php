<?php
/**
 * Theme Functions.
 *
 * @package great-day-improvements
 */

if ( ! defined( 'GREAT_DAY_IMPROVEMENTS_THEME_VERSION' ) ) {
	define( 'GREAT_DAY_IMPROVEMENTS_THEME_VERSION', '1.0' );
}

if ( ! defined( 'GREAT_DAY_IMPROVEMENTS_THEME_PATH' ) ) {
	define( 'GREAT_DAY_IMPROVEMENTS_THEME_PATH', __DIR__ );
}

if ( ! defined( 'GREAT_DAY_IMPROVEMENTS_THEME_URL' ) ) {
	define( 'GREAT_DAY_IMPROVEMENTS_THEME_URL', get_template_directory_uri() );
}

if ( ! defined( 'GREAT_DAY_IMPROVEMENTS_SRC_IMG_URI' ) ) {
	define( 'GREAT_DAY_IMPROVEMENTS_SRC_IMG_URI', untrailingslashit( get_template_directory_uri() ) . '/assets/src/images' );
}

if ( ! defined( 'GREAT_DAY_IMPROVEMENTS_BUILD_URI' ) ) {
	define( 'GREAT_DAY_IMPROVEMENTS_BUILD_URI', untrailingslashit( get_template_directory_uri() ) . '/assets/build' );
}

if ( ! defined( 'GREAT_DAY_IMPROVEMENTS_LIBRARY_URI' ) ) {
	define( 'GREAT_DAY_IMPROVEMENTS_LIBRARY_URI', untrailingslashit( get_template_directory_uri() ) . '/assets/library' );
}

if ( ! defined( 'GREAT_DAY_IMPROVEMENTS_BUILD_PATH' ) ) {
	define( 'GREAT_DAY_IMPROVEMENTS_BUILD_PATH', untrailingslashit( get_template_directory() ) . '/assets/build' );
}

if ( ! defined( 'GREAT_DAY_IMPROVEMENTS_SRC_BLOCK_DIR_PATH' ) ) {
	define( 'GREAT_DAY_IMPROVEMENTS_SRC_BLOCK_DIR_PATH', get_template_directory() . '/assets/build/blocks' );
}

if ( ! defined( 'GREAT_DAY_IMPROVEMENTS_PRIMARY_HEADER' ) ) {
	define( 'GREAT_DAY_IMPROVEMENTS_PRIMARY_HEADER', 'primary-header' );
}

if ( ! defined( 'GREAT_DAY_IMPROVEMENTS_PRIMARY_FOOTER' ) ) {
	define( 'GREAT_DAY_IMPROVEMENTS_PRIMARY_FOOTER', 'primary-footer' );
}

/**
 * Load up the class autoloader.
 */
require_once GREAT_DAY_IMPROVEMENTS_THEME_PATH . '/includes/helpers/autoloader.php';

/**
 * Theme Init
 *
 * Sets up the theme.
 *
 * @return void
 * @since 1.0.0
 */
function great_day_improvements_get_theme_instance() {
	\GREAT_DAY_IMPROVEMENTS\Includes\Great_Day_Improvements::get_instance();
}

great_day_improvements_get_theme_instance();

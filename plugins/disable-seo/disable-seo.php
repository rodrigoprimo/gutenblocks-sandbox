<?php
/**
 * Disable plugin before making live.
 *
 * @license   http://www.gnu.org/licenses/gpl-3.0.html GNU General Public License, version 3 or higher
 *
 * @wordpress-plugin
 * Plugin Name: Disable SEO
 * Version:     0.1.0
 * Plugin URI:  https://www.multidots.com
 * Description: This plugin disable the pages from crawl. Set no-index, no-follow. Disable the plugin before making site live.
 * Author:      Multidots
 * Author URI:  https://www.multidots.com
 * Text Domain: disable-seo
 * Domain Path: /languages/
 * License:     GPL v3
 * Requires at least: 6.0
 * Requires PHP: 5.6.20
 * 
 * @package disable-seo
 */

/**
 * Network headers.
 *
 * @param array $headers headers.
 * @return array
 */
function disable_seo_set_headers( $headers ) {

	if ( ! isset( $headers['X-Robots-Tag'] ) ) {
		$headers['X-Robots-Tag'] = 'noindex, nofollow';
	}

	return $headers;
}

add_filter( 'wp_headers', 'disable_seo_set_headers', 999, 1 );

<?php
/**
 * The plugin-menu-specific functionality of the plugin.
 *
 * @package    better-by-default
 * @author     Multidots <info@multidots.com>
 */

namespace BetterByDefault\Inc\Simplify;

use BetterByDefault\Inc\Traits\Singleton;
use BetterByDefault\Inc\Utils\Admin_Menu_Utils;
/**
 * Plugin_Menu class file.
 */
class Plugin_Menu {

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

		$this->setup_plugin_menu_style_hooks();
	}
	/**
	 * Function is used to define setup_plugin_menu_style hooks.
	 *
	 * @since   1.0.0
	 */
	public function setup_plugin_menu_style_hooks() {

		add_action( 'admin_menu', array( $this, 'move_plugin_menus' ), PHP_INT_MAX );
	}


	/**
	 * Move plugin menus to different locations in the admin menu.
	 *
	 * @return void
	 */
	public function move_plugin_menus() {
		$admin_menu = Admin_Menu_Utils::instance();

		$migrate_item = function ( $submenu_page, $menu_page, $target_menu ) use ( $admin_menu ) {
			global $wp_filter;

			static $feedback_menu_slug = null;
			static $insights_menu_slug = null;

			switch ( $target_menu ) {
				case 'feedback':
					if ( ! $feedback_menu_slug ) {
						$menu_title = '';
						if ( ! $menu_title ) {
							$menu_title = __( 'Feedback', 'better-by-default' );
						}
						add_menu_page(
							$menu_title,
							$menu_title,
							'read',
							'better-by-default-feedback',
							static function () {},
							'dashicons-feedback',
							30
						);
						$feedback_menu_slug = 'better-by-default-feedback';
					}
					$new_menu_slug = $feedback_menu_slug;
					break;
				case 'insights':
					if ( ! $insights_menu_slug ) {
						$menu_title = '';
						if ( ! $menu_title ) {
							$menu_title = __( 'Insights', 'better-by-default' );
						}
						add_menu_page(
							$menu_title,
							$menu_title,
							'read',
							'better-by-default-insights',
							static function () {},
							'dashicons-analytics',
							40
						);
						$insights_menu_slug = 'better-by-default-insights';
					}
					$new_menu_slug = $insights_menu_slug;
					break;
				case 'appearance':
				case 'themes':
					$new_menu_slug = 'themes.php';
					break;
				case 'plugins':
					$new_menu_slug = 'plugins.php';
					break;
				case 'users':
					$new_menu_slug = 'users.php';
					break;
				case 'tools':
					$new_menu_slug = 'tools.php';
					break;
				case 'options':
				case 'settings':
					$new_menu_slug = 'options-general.php';
					break;
			}

			if ( ! isset( $new_menu_slug ) ) {
				return false;
			}

			$hook_submenu_slug = plugin_basename( $submenu_page[2] );
			$hook_menu_slug    = plugin_basename( $menu_page[2] );
			$old_hookname      = get_plugin_page_hookname( $hook_submenu_slug, $hook_menu_slug );

			if ( ! $admin_menu->move_submenu_page( $menu_page[2], $submenu_page[2], $new_menu_slug ) ) {
				return false;
			}

			$new_title = sprintf(
				/* translators: 1: menu title, 2: submenu title */
				__( '%1$s: %2$s', 'better-by-default' ),
				trim( explode( '<span class="update-plugins', $menu_page[0] )[0] ),
				$submenu_page[0]
			);
			$admin_menu->update_submenu_page_menu_title( $new_menu_slug, $submenu_page[2], $new_title );
			$admin_menu->update_submenu_page_doc_title( $new_menu_slug, $submenu_page[2], $new_title );

			$new_hookname = get_plugin_page_hookname( $hook_submenu_slug, $new_menu_slug );

			// Copy old page hook so that links to the admin page work correctly.
			if ( isset( $wp_filter[ $old_hookname ] ) ) {
				// phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited
				$wp_filter[ $new_hookname ] = $wp_filter[ $old_hookname ];
			}

			return array(
				'old_parent'   => $menu_page[2],
				'new_parent'   => $new_menu_slug,
				'old_hookname' => $old_hookname,
				'new_hookname' => $new_hookname,
			);
		};

		$jetpack_site_id = false;

		if ( ! $jetpack_site_id ) {
			$jetpack_site_id = rtrim(
				str_replace(
					'/',
					'::',
					preg_replace( '#^.*?://#', '', home_url() )
				),
				':'
			);
		}
		$jetpack_subscribers_old = esc_url(
			'https://jetpack.com/redirect/?source=jetpack-menu-calypso-subscribers&site=' . $jetpack_site_id
		);
		$jetpack_subscribers_new = esc_url(
			'https://jetpack.com/redirect/?source=jetpack-menu-jetpack-manage-subscribers&site=' . $jetpack_site_id
		);

		$move_plugin_menus = array_merge(
			array(
				'akismet-key-config'      => 'settings',
				'googlesitekit-splash'    => 'insights',
				'googlesitekit-dashboard' => 'insights',
				'googlesitekit-settings'  => 'settings',
				'jetpack'                 => 'insights',
				'jetpack#/dashboard'      => 'insights',
				'my-jetpack'              => 'settings',
				'jetpack#/settings'       => 'settings',
				'jetpack-boost'           => 'settings',
				'jetpack-search'          => 'hide',
				$jetpack_subscribers_old  => 'insights',
				$jetpack_subscribers_new  => 'insights',
				'wpcf7'                   => 'feedback',
				'wpcf7-new'               => 'hide',
				'wpcf7-integration'       => 'settings',
				'wpseo_dashboard'         => 'hide',
				'wpseo_page_settings'     => 'settings',
				'wpseo_integrations'      => 'hide',
				'wpseo_tools'             => 'tools',
				'wpseo_page_academy'      => 'hide',
				'wpseo_licenses'          => 'hide',
				'wpseo_workouts'          => 'hide',
				'wpseo_redirects'         => 'hide',
				'wpseo_page_support'      => 'hide',
			),
			array()
		);

		$moved = array();
		foreach ( $move_plugin_menus as $menu_slug => $target_menu ) {
			$menu_page = $admin_menu->get_menu_page( $menu_slug );
			if ( ! $menu_page ) {
				continue;
			}

			$submenu_pages = $admin_menu->get_submenu_pages( $menu_slug );
			foreach ( $submenu_pages as $submenu_page ) {
				if ( isset( $move_plugin_menus[ $submenu_page[2] ] ) ) {
					// Do not make any change if no target set or explicitly forced to keep.
					if ( empty( $move_plugin_menus[ $submenu_page[2] ] ) || 'keep' === $move_plugin_menus[ $submenu_page[2] ] ) {
						continue;
					}

					// Simply hide the submenu page if target set to 'hide'.
					if ( 'hide' === $move_plugin_menus[ $submenu_page[2] ] ) {
						$admin_menu->remove_submenu_page( $menu_page[2], $submenu_page[2] );
						continue;
					}

					// Otherwise, attempt to move to the target menu set.
					$migration_data = $migrate_item( $submenu_page, $menu_page, $move_plugin_menus[ $submenu_page[2] ] );
					if ( $migration_data ) {
						$moved[ $submenu_page[2] ]                    = $migration_data;
						$moved[ $submenu_page[2] ]['new_parent_file'] = str_ends_with( $migration_data['new_parent'], '.php' ) ? $migration_data['new_parent'] : 'admin.php';
						$moved[ $submenu_page[2] ]['hash_children']   = array();
						if ( str_contains( $submenu_page[2], '#' ) ) {
							$unhashed_slug = explode( '#', $submenu_page[2] )[0];
							if ( isset( $moved[ $unhashed_slug ] ) ) {
								if ( 'admin.php' === $moved[ $submenu_page[2] ]['new_parent_file'] ) {
									$moved[ $unhashed_slug ]['new_parent']      = $moved[ $submenu_page[2] ]['new_parent'];
									$moved[ $unhashed_slug ]['new_parent_file'] = $moved[ $submenu_page[2] ]['new_parent_file'];
								}
								$moved[ $unhashed_slug ]['hash_children'][] = $submenu_page[2];
								continue;
							}
							$moved[ $unhashed_slug ]                  = $moved[ $submenu_page[2] ];
							$moved[ $unhashed_slug ]['hash_children'] = array( $submenu_page[2] );
						}
					}
				}
			}
		}

		add_action(
			'admin_init',
			function () use ( $moved, $admin_menu ) {
				global $pagenow, $plugin_page;

				if ( ! isset( $plugin_page ) || ! isset( $moved[ $plugin_page ] ) ) {
					return;
				}

				$current_moved_page = $moved[ $plugin_page ];
				$real_page_slug     = $plugin_page;

				// If there are hashed children, try to find a more specific match within those.
				if ( $current_moved_page['hash_children'] ) {
					foreach ( $current_moved_page['hash_children'] as $submenu_page_slug ) {
						if ( isset( $moved[ $submenu_page_slug ] ) && $pagenow === $moved[ $submenu_page_slug ]['new_parent_file'] ) {
							$current_moved_page = $moved[ $submenu_page_slug ];
							$real_page_slug     = $submenu_page_slug;
							break;
						}
					}
				}

				// Override the hook suffix global to make sure relevant hooks added based on the original location still fire.
				if ( get_plugin_page_hookname( $plugin_page, $pagenow ) === $current_moved_page['new_hookname'] ) {
					add_action(
						'load-' . $current_moved_page['new_hookname'],
						function () use ( $current_moved_page ) {
							global $hook_suffix;

							// phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited
							$hook_suffix = $current_moved_page['old_hookname'];
						}
					);
				}

				// Override further variables if this is a hashed child page.
				if ( $real_page_slug !== $plugin_page ) {
					// Set $title global to prevent it from being null, which can cause a PHP notice.
					$submenu_page = $admin_menu->get_submenu_page( $current_moved_page['new_parent'], $real_page_slug );
					if ( $submenu_page ) {
						// phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited
						$GLOBALS['title'] = isset( $submenu_page[3] ) ? $submenu_page[3] : $submenu_page[0];
					}

					// Override parent and submenu file globals.
					add_filter(
						'parent_file',
						function () use ( $current_moved_page ) {
							return $current_moved_page['new_parent'];
						}
					);
					add_filter(
						'submenu_file',
						function () use ( $real_page_slug ) {
							return $real_page_slug;
						}
					);
				}
			}
		);
	}
}

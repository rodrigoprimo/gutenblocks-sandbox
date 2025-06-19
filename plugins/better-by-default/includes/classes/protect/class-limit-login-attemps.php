<?php
/**
 * The limit-login-attemps-specific functionality of the plugin.
 *
 * Defines the plugin name, version, and two examples hooks for how to
 * enqueue the limit-login-attemps-specific stylesheet and JavaScript.
 *
 * @package    better-by-default
 * @author     Multidots <info@multidots.com>
 */

namespace BetterByDefault\Inc\Protect;

use BetterByDefault\Inc\Traits\Singleton;

/**
 * Limit_Login_Attemps class file.
 */
class Limit_Login_Attemps {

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
	 * Options retrieved from settings.
	 *
	 * @var array
	 */
	private $options;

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

		$this->setup_limit_login_attemps_hooks();
	}
	/**
	 * Function is used to define limit-login-attemps hooks.
	 *
	 * @since   1.0.0
	 */
	public function setup_limit_login_attemps_hooks() {

		$this->options = get_option( BETTER_BY_DEFAULT_PROTECT_OPTIONS, array() );

		add_filter( 'authenticate', array( $this, 'maybe_allow_login' ), 999, 1 );

		add_action( 'login_enqueue_scripts', array( $this, 'maybe_hide_login_form' ) );
		add_filter( 'login_message', array( $this, 'add_failed_login_message' ) );
		add_action( 'wp_login_failed', array( $this, 'log_failed_login' ), 5 );

		// Higher priority than one in Change Login URL.
		add_action( 'wp_login', array( $this, 'clear_failed_login_log' ) );
	}

	/**
	 * Maybe allow login if not locked out. Should return WP_Error object if not allowed to login.
	 *
	 * @param mixed $user_or_error WP_User object if the user is authenticated. WP_Error or null otherwise.
	 * @since 1.0.0
	 */
	public function maybe_allow_login( $user_or_error ) {
		global $wpdb, $better_by_default_limit_login;

		$table_name = $wpdb->prefix . 'better_by_default_failed_logins';

		// Get values from options needed to do various checks.
		$options                = $this->options;
		$failed_login_attempts  = $options['failed_login_attempts'];
		$login_lockout_maxcount = $options['login_lockout_maxcount'];

		$ip_address_whitelist_raw = ( isset( $options['limit_login_attempts_ip_whitelist'] ) ) ? explode( PHP_EOL, $options['limit_login_attempts_ip_whitelist'] ) : array();
		$ip_address_whitelist     = array();
		if ( ! empty( $ip_address_whitelist_raw ) ) {
			foreach ( $ip_address_whitelist_raw as $ip_address ) {
				$ip_address_whitelist[] = trim( $ip_address );
			}
		}

		$login_logout_options = get_option( BETTER_BY_DEFAULT_PROTECT_OPTIONS, array() );

		$change_login_url  = isset( $login_logout_options['change_login_url'] ) ? $login_logout_options['change_login_url'] : false;
		$custom_login_slug = isset( $login_logout_options['custom_login_slug'] ) ? $login_logout_options['custom_login_slug'] : '';

		// Instantiate object to access common methods.
		$common_methods = new \BetterByDefault\Inc\Common_Methods();

		// Get user/visitor IP address.
		$ip_address   = $common_methods->get_user_ip_address( 'ip' );
		$result_count = 0;
		if ( ! in_array( $ip_address, $ip_address_whitelist, true ) ) { // IP is not whitelisted.
			// Check if IP address has failed login attempts recorded in the DB log.
			$sql = $wpdb->prepare("SELECT * FROM `" . $table_name . "` Where `ip_address` = %s", $ip_address);	//phpcs:ignore
			$result = $wpdb->get_results( $sql, ARRAY_A );	//phpcs:ignore

			$result_count = count( $result );

			if ( $result_count > 0 ) { // IP address has been recorded in the database.
				$fail_count    = $result[0]['fail_count'];
				$lockout_count = $result[0]['lockout_count'];
				$last_fail_on  = $result[0]['unixtime'];
			} else {
				$fail_count    = 0;
				$lockout_count = 0;
				$last_fail_on  = '';
			}
		} else { // IP is whitelisted.
			$result        = array();
			$result_count  = 0;
			$fail_count    = 0;
			$lockout_count = 0;
			$last_fail_on  = '';
		}

		$request_uri = isset( $_SERVER['REQUEST_URI'] ) && ! empty( $_SERVER['REQUEST_URI'] ) ? esc_url_raw( wp_unslash( $_SERVER['REQUEST_URI'] ) ) : '';

		// Initialize the global variable.
		$better_by_default_limit_login = array(
			'ip_address'               => $ip_address,
			'request_uri'              => $request_uri,
			'ip_address_log'           => $result,
			'fail_count'               => $fail_count,
			'lockout_count'            => $lockout_count,
			'maybe_lockout'            => false,
			'extended_lockout'         => false,
			'within_lockout_period'    => false,
			'lockout_period'           => 0,
			'lockout_period_remaining' => 0,
			'failed_login_attempts'    => $failed_login_attempts,
			'login_lockout_maxcount'   => $login_lockout_maxcount,
			'default_lockout_period'   => ( 60 * 15 - 1 ), // 15 minutes in seconds.
			'extended_lockout_period'  => ( 24 * 60 * 60 - 1 ), // 24 hours in seconds.
			'change_login_url'         => $change_login_url, // is custom login URL enabled?.
			'custom_login_slug'        => $custom_login_slug,
		);

		if ( ! in_array( $ip_address, $ip_address_whitelist, true ) ) { // IP is not whitelisted.

			if ( $result_count > 0 ) { // IP address has been recorded in the database.

				// Failed attempts have been recorded and fulfills lockout condition.
				if ( ! empty( $fail_count ) && ( 0 === ( $fail_count ) % $failed_login_attempts ) ) {

					$better_by_default_limit_login['maybe_lockout'] = true;

					// Has reached max / gone beyond number of lockouts allowed?.
					if ( $lockout_count >= $login_lockout_maxcount ) {
						$better_by_default_limit_login['extended_lockout'] = true;
						$lockout_period                             = $better_by_default_limit_login['extended_lockout_period'];
					} else {
						$better_by_default_limit_login['extended_lockout'] = false;
						$lockout_period                             = $better_by_default_limit_login['default_lockout_period'];
					}

					$better_by_default_limit_login['lockout_period'] = $lockout_period;

					// User/visitor is still within the lockout period.
					if ( ( time() - $last_fail_on ) <= $better_by_default_limit_login['lockout_period'] ) {
						$better_by_default_limit_login['within_lockout_period']    = true;
						$better_by_default_limit_login['lockout_period_remaining'] = $better_by_default_limit_login['lockout_period'] - ( time() - $last_fail_on );

						if ( $better_by_default_limit_login['lockout_period_remaining'] <= 60 ) {
							// Get remaining lockout period in minutes and seconds.
							$lockout_period_remaining = $better_by_default_limit_login['lockout_period_remaining'] . ' seconds';

						} elseif ( $better_by_default_limit_login['lockout_period_remaining'] <= 60 * 60 ) {
							// Get remaining lockout period in minutes and seconds.
							$lockout_period_remaining = $common_methods->seconds_to_period( $better_by_default_limit_login['lockout_period_remaining'], 'to-minutes-seconds' );

						} elseif ( $better_by_default_limit_login['lockout_period_remaining'] > 60 * 60 && $better_by_default_limit_login['lockout_period_remaining'] <= 24 * 60 * 60 ) {
							// Get remaining lockout period in minutes and seconds.
							$lockout_period_remaining = $common_methods->seconds_to_period( $better_by_default_limit_login['lockout_period_remaining'], 'to-hours-minutes-seconds' );

						} elseif ( $better_by_default_limit_login['lockout_period_remaining'] > 24 * 60 * 60 ) {
							// Get remaining lockout period in minutes and seconds.
							$lockout_period_remaining = $common_methods->seconds_to_period( $better_by_default_limit_login['lockout_period_remaining'], 'to-days-hours-minutes-seconds' );

						}

						$error = new \WP_Error( 'ip_address_blocked', '<b>WARNING!</b> You\'ve been locked out. You can login again in ' . $lockout_period_remaining . '.' );

						return $error;

					} else { // User/visitor is no longer within the lockout period.

						$better_by_default_limit_login['within_lockout_period'] = false;

						if ( $lockout_count === $login_lockout_maxcount ) {

							// Remove the DB log entry for the current IP address. i.e. release from extended lockout.

							$where        = array( 'ip_address' => $ip_address );
							$where_format = array( '%s' );

							// Delete existing data in the database.
							$wpdb->delete(		// phpcs:ignore
								$table_name,
								$where,
								$where_format
							);

						}

						return $user_or_error;

					}
				} else {

					$better_by_default_limit_login['maybe_lockout'] = false;

					return $user_or_error;

				}
			} else { // IP address has not been recorded in the database.

				return $user_or_error;

			}
		} else {  // IP is whitelisted.
			return $user_or_error;
		}
	}

	/**
	 * Disable login form inputs via CSS
	 *
	 * @since 1.0.0
	 */
	public function maybe_hide_login_form() {
		global $better_by_default_limit_login;

		if ( isset( $better_by_default_limit_login['within_lockout_period'] ) && $better_by_default_limit_login['within_lockout_period'] ) {

			// Hide logo, login form and the links below it.
			?>
			<script>
				document.addEventListener("DOMContentLoaded", function(event) {
					var loginForm = document.getElementById("loginform");
					loginForm.remove();
				});
			</script>
			<style type="text/css">

				body.login {
					background: #fff;
					position: relative;
				}
				.login #login .notice-error {
					overflow: hidden;
					background: transparent;
					border: 0;
					margin: 0;
					padding: 0;
					width: 500px;
					box-shadow: none;
				}
				.login #login .notice-error >p {
					padding: 0 50px;
					font-size: 18px;
					line-height: 28px;
					text-align: center;
					color: #000;
				}
				.login #login {
					width: 500px;
					display: flex;
					flex-direction: column;
					align-items: center;
					justify-content: center;
					height: 100vh;
					padding: 0 !important;
				}
				.login #login .notice-error >p>b {
					display: block;
					font-size: 50px;
					margin-bottom: 25px;
					padding: 10px 0;
				}
				.login #login .notice-error >p>b:before {
					content: '⚠';
					font-size: 50px;
					color: #d63638;
					margin-right: 5px;
				}
				#login h1,
				#loginform,
				#login #nav,
				#backtoblog,
				.language-switcher { 
					display: none; 
				}

				@media screen and (max-height: 550px) {

					#login {
						padding: 80px 0 20px !important;
					}

				}

			</style>
			<?php
		} else {
			$options               = $this->options;
			$failed_login_attempts = $options['failed_login_attempts'];
			$rl                    = filter_input( INPUT_GET, 'rl', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$page_was_reloaded     = isset( $rl ) && 1 === (int) $rl ? true : false;
			$failed_login_attempts = ! empty( $failed_login_attempts ) ? intval( $failed_login_attempts ) : 0;

			if ( isset( $better_by_default_limit_login['fail_count'] )
				&& ( ( $failed_login_attempts - 1 ) === intval( $better_by_default_limit_login['fail_count'] )
					|| ( 2 * $failed_login_attempts - 1 ) === intval( $better_by_default_limit_login['fail_count'] )
					|| ( 3 * $failed_login_attempts - 1 ) === intval( $better_by_default_limit_login['fail_count'] )
					|| ( 4 * $failed_login_attempts - 1 ) === intval( $better_by_default_limit_login['fail_count'] )
					|| ( 5 * $failed_login_attempts - 1 ) === intval( $better_by_default_limit_login['fail_count'] )
					|| ( 6 * $failed_login_attempts - 1 ) === intval( $better_by_default_limit_login['fail_count'] )
				)
			) {
				// Custom Login URL is not enabled then, e.g. /manage.
				// Default login URL, i.e. /wp-login.php.
				// Reload the login page so we get the up-to-date data in $better_by_default_limit_login.
				// Only reload if page was not reloaded before. This prevents infinite reloads.
				if ( ( ! isset( $options['change_login_url'] ) || empty( $options['change_login_url'] ) ) && ! $page_was_reloaded ) {
					?>
					<script>
						let url = window.location.href;    
						if (url.indexOf('?') > -1){
							url += '&rl=1'
						} else {
							url += '?rl=1'
						}
						location.replace(url);
					</script>
					<?php
				}
			}
		}
	}

	/**
	 * Add login error message on top of the login form
	 *
	 * @param string $message The login error message.
	 * @since 1.0.0
	 */
	public function add_failed_login_message( $message ) {
		global $better_by_default_limit_login;

		if ( isset( $_REQUEST['failed_login'] ) && 'true' === sanitize_text_field( $_REQUEST['failed_login'] ) ) {	// phpcs:ignore

			if ( ! is_null( $better_by_default_limit_login ) && isset( $better_by_default_limit_login['within_lockout_period'] ) && ! $better_by_default_limit_login['within_lockout_period'] ) {

				$message = '<div id="login_error" class="notice notice-error"><b>' . __( 'Error:', 'better-by-default' ) . '</b> ' . __( 'Invalid username/email or incorrect password.', 'better-by-default' ) . '</div>';

			}
		}

		return $message;
	}

	/**
	 * Log failed login attempts
	 *
	 * @param string $username The username.
	 * @since 1.0.0
	 */
	public function log_failed_login( $username ) {
		global $wpdb, $better_by_default_limit_login;

		$table_name = $wpdb->prefix . 'better_by_default_failed_logins';

		// Check if the IP address has been used in a failed login attempt before, i.e. has it been recorded in the database?.
		$sql = $wpdb->prepare( "SELECT * FROM `" . $table_name . "` WHERE `ip_address` = %s", $better_by_default_limit_login['ip_address'] );	//phpcs:ignore
		$result = $wpdb->get_results( $sql, ARRAY_A );	//phpcs:ignore
		$result_count = count( $result );

		// Update logged info for the IP address in the global variable.
		$better_by_default_limit_login['ip_address_log'] = $result;

		if ( 0 === $result_count ) { // IP address has not been recorded in the database.

			$new_fail_count    = 1;
			$new_lockout_count = 0;

		} else { // IP address has been recorded in the database.

			$new_fail_count    = $result[0]['fail_count'] + 1;
			$new_lockout_count = floor( ( $result[0]['fail_count'] + 1 ) / $better_by_default_limit_login['failed_login_attempts'] );

		}

		// Time stamps.
		$unixtime = time();
		if ( function_exists( 'wp_date' ) ) {
			$datetime_wp = wp_date( 'Y-m-d H:i:s', $unixtime );
		} else {
			$datetime_wp = date_i18n( 'Y-m-d H:i:s', $unixtime );
		}

		$data = array(
			'ip_address'    => $better_by_default_limit_login['ip_address'],
			'username'      => $username,
			'fail_count'    => $new_fail_count,
			'lockout_count' => $new_lockout_count,
			'request_uri'   => $better_by_default_limit_login['request_uri'],
			'unixtime'      => $unixtime,
			'datetime_wp'   => $datetime_wp,
			'info'          => '',
		);

		$data_format = array(
			'%s',
			'%s',
			'%d',
			'%d',
			'%s',
			'%d',
			'%s',
			'%s',
		);

		if ( 0 === $result_count ) {

			// Insert into the database.
			$result = $wpdb->insert(	//phpcs:ignore
				$table_name,
				$data,
				$data_format
			);

		} else {

			$fail_count    = $result[0]['fail_count'];
			$lockout_count = $result[0]['lockout_count'];

			$where        = array( 'ip_address' => $better_by_default_limit_login['ip_address'] );
			$where_format = array( '%s' );

			// Failed attempts have been recorded and fulfills lockout condition.
			if ( ! empty( $fail_count ) && ( intval( $fail_count ) % intval( $better_by_default_limit_login['failed_login_attempts'] ) === 0 ) ) {

				// Has reached max / gone beyond number of lockouts allowed?.
				if ( $lockout_count >= $better_by_default_limit_login['login_lockout_maxcount'] ) {
					$better_by_default_limit_login['extended_lockout'] = true;
					$lockout_period                             = $better_by_default_limit_login['extended_lockout_period'];
				} else {
					$better_by_default_limit_login['extended_lockout'] = false;
					$lockout_period                             = $better_by_default_limit_login['default_lockout_period'];
				}

				$better_by_default_limit_login['lockout_period'] = $lockout_period;

				// User/visitor is still within the lockout period.
				if ( $lockout_count < $better_by_default_limit_login['login_lockout_maxcount'] ) {

						// Update existing data in the database.
						$wpdb->update(	//phpcs:ignore
							$table_name,
							$data,
							$where,
							$data_format,
							$where_format
						);
				}
			} else {

				// Update existing data in the database.
				$wpdb->update(	//phpcs:ignore
					$table_name,
					$data,
					$where,
					$data_format,
					$where_format
				);

			}
		}
	}

	/**
	 * Clear failed login attempts log after successful login
	 *
	 * @since 1.0.0
	 */
	public function clear_failed_login_log() {
		global $wpdb, $better_by_default_limit_login;

		$table_name = $wpdb->prefix . 'better_by_default_failed_logins';
		$ip_address = isset( $better_by_default_limit_login['ip_address'] ) ? $better_by_default_limit_login['ip_address'] : '';

		// Remove the DB log entry for the current IP address.

		$where        = array( 'ip_address' => $ip_address );
		$where_format = array( '%s' );

		$wpdb->delete(	//phpcs:ignore
			$table_name,
			$where,
			$where_format
		);
	}
}

<?php
/**
 * The admin-specific functionality of the plugin.
 *
 * @package    GDI_Service_Locator
 * @subpackage GDI_Service_Locator/admin
 */

namespace GDI_Service_Locator\Inc;

use GDI_Service_Locator\Inc\Traits\Singleton;

/**
 * Class Admin
 * Handles admin-specific functionalities.
 */
class Admin {

	use Singleton;

	private $version;
	private $option_name = 'gdi_service_locator_settings';

	protected function __construct() {
		$this->version = defined( 'GDI_SERVICE_LOCATOR_VERSION' ) ? GDI_SERVICE_LOCATOR_VERSION : '1.0.0';
		$this->setup_hooks();
	}

	private function setup_hooks() {
		add_action( 'admin_menu', array( $this, 'add_plugin_settings_page' ) );
		add_action( 'admin_init', array( $this, 'initialize_settings' ) );
		add_action( 'admin_enqueue_scripts', array( $this, 'enqueue_admin_assets' ) );
		add_action( 'upload_mimes', array( $this, 'gdi_allow_mimes_upload' ) ); // phpcs:ignore
		add_filter( 'manage_edit-service-type_columns', array( $this, 'gdi_add_service_type_columns' ) );
		add_action( 'manage_service-type_custom_column', array( $this, 'gdi_render_service_type_column_content' ), 10, 3 );
		
	}

	public function enqueue_admin_assets() {
		wp_enqueue_style( 'gdi-service-locator', GDI_SERVICE_LOCATOR_URL . 'assets/build/admin.css', array(), $this->version, 'all' );
		wp_enqueue_script( 'gdi-service-locator', GDI_SERVICE_LOCATOR_URL . 'assets/build/admin.js', array( 'jquery' ), $this->version, false );

		wp_localize_script(
			'gdi-service-locator',
			'siteConfig',
			array(
				'ajaxUrl'    => esc_url( admin_url( 'admin-ajax.php' ) ),
				'ajax_nonce' => wp_create_nonce( 'ajax_nonce' ),
			)
		);
	}

	public function add_plugin_settings_page() {
		add_submenu_page(
			'edit.php?post_type=services',
			esc_html__( 'Services Locator Settings', 'gdi-service-locator' ),
			esc_html__( 'Settings', 'gdi-service-locator' ),
			'manage_options',
			'gdi-service-locator',
			array( $this, 'render_settings_page' )
		);
	}

	public function render_settings_page() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}

		if ( isset( $_GET['settings-updated'] ) && 'true' === $_GET['settings-updated'] ) { // phpcs:ignore WordPress.Security.NonceVerification
			add_settings_error( 'gdi_service_locator_messages', 'gdi_service_locator_message', __( 'Settings saved successfully.', 'gdi-service-locator' ), 'updated' );
		}

		settings_errors( 'gdi_service_locator_messages' );

		?>
		<div class="wrap">
			<h1><?php esc_html_e( 'Services Locator Settings', 'gdi-service-locator' ); ?></h1>
			<form method="post" action="options.php">
				<?php
					settings_fields( 'gdi_service_locator_option_group' );
					do_settings_sections( 'gdi-service-locator-admin' );
					submit_button();
				?>
			</form>
		</div>
		<?php
	}

	public function initialize_settings() {
		register_setting(
			'gdi_service_locator_option_group',
			$this->option_name,
			array( $this, 'sanitize_inputs' )
		);

		// API Settings section.
		add_settings_section(
			'gdi_service_locator_api_settings_section',
			esc_html__( 'Service Locator API Settings', 'gdi-service-locator' ),
			null,
			'gdi-service-locator-admin'
		);

		add_settings_field(
			'api_base_url',
			esc_html__( 'API Base URL', 'gdi-service-locator' ),
			array( $this, 'render_api_base_url_field' ),
			'gdi-service-locator-admin',
			'gdi_service_locator_api_settings_section'
		);

		// Authentication Type section.
		add_settings_section(
			'gdi_service_locator_auth_type_section',
			esc_html__( 'Authentication Settings', 'gdi-service-locator' ),
			null,
			'gdi-service-locator-admin'
		);

		// Add the authentication type radio buttons.
		add_settings_field(
			'auth_type',
			esc_html__( 'Authentication Type', 'gdi-service-locator' ),
			array( $this, 'render_auth_type_field' ),
			'gdi-service-locator-admin',
			'gdi_service_locator_auth_type_section'
		);

		// Username field.
		add_settings_field(
			'api_username',
			esc_html__( 'Username', 'gdi-service-locator' ),
			array( $this, 'render_api_username_field' ),
			'gdi-service-locator-admin',
			'gdi_service_locator_auth_type_section'
		);

		// Password field.
		add_settings_field(
			'api_password',
			esc_html__( 'Password', 'gdi-service-locator' ),
			array( $this, 'render_api_password_field' ),
			'gdi-service-locator-admin',
			'gdi_service_locator_auth_type_section'
		);

		// Authorization field.
		add_settings_field(
			'api_auth_value',
			esc_html__( 'Authorization Value', 'gdi-service-locator' ),
			array( $this, 'render_api_auth_value_field' ),
			'gdi-service-locator-admin',
			'gdi_service_locator_auth_type_section'
		);
	}

	/**
	 * Sanitize input fields before saving to the database.
	 *
	 * This function handles the sanitization of various settings fields to ensure secure and clean data is saved.
	 * It checks the existence of the input fields and applies the appropriate sanitization function.
	 *
	 * @param array $input The raw input data from the settings form.
	 * @return array The sanitized data ready to be saved.
	 */
	public function sanitize_inputs( $input ) {
		$sanitized = array();

		if ( isset( $input['api_base_url'] ) ) {
			$sanitized['api_base_url'] = esc_url_raw( $input['api_base_url'] );
		}

		if ( isset( $input['auth_type'] ) ) {
			$sanitized['auth_type'] = sanitize_text_field( $input['auth_type'] );
		}

		if ( isset( $input['api_username'] ) ) {
			$sanitized['api_username'] = sanitize_text_field( $input['api_username'] );
		}

		if ( isset( $input['api_password'] ) ) {
			$sanitized['api_password'] = sanitize_text_field( $input['api_password'] );
		}

		if ( isset( $input['api_auth_value'] ) ) {
			$sanitized['api_auth_value'] = sanitize_text_field( $input['api_auth_value'] );
		}

		return $sanitized;
	}

	/**
	 * Render the API Base URL input field.
	 *
	 * Displays a text input field in the settings page for users to enter the API Base URL.
	 * The field value is retrieved from the stored plugin options.
	 */
	public function render_api_base_url_field() {
		$options = get_option( $this->option_name );
		?>
		<input class="regular-text" type="text" name="<?php echo esc_attr( $this->option_name ); ?>[api_base_url]" id="api_base_url" value="<?php echo isset( $options['api_base_url'] ) ? esc_attr( $options['api_base_url'] ) : ''; ?>">
		<?php
	}

	/**
	 * Render the Authentication Type radio buttons.
	 *
	 * Displays radio buttons to allow users to select the authentication type (Username/Password or Authorization).
	 * The selected value is retrieved from the stored plugin options.
	 */
	public function render_auth_type_field() {
		$options = get_option( $this->option_name );
		$auth_type = isset( $options['auth_type'] ) ? $options['auth_type'] : 'username_password';
		?>
		<label>
			<input type="radio" name="<?php echo esc_attr( $this->option_name ); ?>[auth_type]" value="username_password" <?php checked( 'username_password', $auth_type ); ?> class="auth-type" data-type="username_password">
			<?php esc_html_e( 'Username/Password', 'gdi-service-locator' ); ?>
		</label>
		<br>
		<label>
			<input type="radio" name="<?php echo esc_attr( $this->option_name ); ?>[auth_type]" value="authorization" <?php checked( 'authorization', $auth_type ); ?> class="auth-type" data-type="authorization">
			<?php esc_html_e( 'Authorization', 'gdi-service-locator' ); ?>
		</label>
		<?php
	}

	/**
	 * Render the API Username input field.
	 *
	 * Displays a text input field for entering the API Username, if the "Username/Password" authentication type is selected.
	 */
	public function render_api_username_field() {
		$options = get_option( $this->option_name );
		$auth_type = isset( $options['auth_type'] ) ? $options['auth_type'] : '';
		$api_username = isset( $options['api_username'] ) ? $options['api_username'] : '';
		?>
		<div id="api_username_field" class="auth-field <?php echo esc_attr($auth_type); ?>">
			<input class="regular-text" type="text" name="<?php echo esc_attr( $this->option_name ); ?>[api_username]" id="api_username" value="<?php echo esc_attr( $api_username ) ?>">
		</div>
		<?php
	}

	/**
	 * Render the API Password input field.
	 *
	 * Displays a text input field for entering the API Password, if the "Username/Password" authentication type is selected.
	 */
	public function render_api_password_field() {
		$options = get_option( $this->option_name );
		$auth_type = isset( $options['auth_type'] ) ? $options['auth_type'] : '';
		$api_password = isset( $options['api_password'] ) ? $options['api_password'] : '';
		?>
		<div id="api_password_field" class="auth-field <?php echo esc_attr($auth_type); ?>">
			<input class="regular-text" type="text" name="<?php echo esc_attr( $this->option_name ); ?>[api_password]" id="api_password" value="<?php echo esc_attr( $api_password ); ?>">
		</div>
		<?php
	}

	/**
	 * Render the Authorization Value input field.
	 *
	 * Displays a text input field for entering the Authorization Value, if the "Authorization" authentication type is selected.
	 */
	public function render_api_auth_value_field() {
		$options = get_option( $this->option_name );
		$auth_type = isset( $options['auth_type'] ) ? $options['auth_type'] : '';
		$api_auth_value = isset( $options['api_auth_value'] ) ? $options['api_auth_value'] : '';
		?>
		<div id="api_auth_value_field" class="auth-field <?php echo esc_attr( $auth_type ) ?>">
			<input class="regular-text" type="text" name="<?php echo esc_attr( $this->option_name ); ?>[api_auth_value]" id="api_auth_value" value="<?php echo esc_attr( $api_auth_value ); ?>">
		</div>
		<?php
	}

	/**
	 * Allow additional mimes uploads in WordPress.
	 *
	 * This function adds MIME types for additional to the list of allowed file types.
	 *
	 * @param array $mime_types An associative array of allowed MIME types.
	 * @return array Updated array of allowed MIME types.
	 */
	public function gdi_allow_mimes_upload( $mime_types ) {
		// Allow CSV files
		$new_filetypes = array();
		$new_filetypes['csv'] = 'text/csv';
		$new_filetypes['svg'] = 'image/svg';

		$mime_types = array_merge($mime_types, $new_filetypes );
		return $mime_types;
	}

	/**
	 * Add custom columns to the Service Type taxonomy list.
	 *
	 * @param array $columns Existing columns.
	 * @return array Modified columns.
	 */
	public function gdi_add_service_type_columns($columns) {
		$columns['popular_service_type'] = __('Popular Service', 'great-day-improvements');
		$columns['order_number'] = __('Order Number', 'great-day-improvements');
		$columns['select_lobs'] = __('Line of Business', 'great-day-improvements');
		return $columns;
	}


	/**
	 * Populate custom columns with content for the Service Type taxonomy.
	 *
	 * @param string $content Current column content.
	 * @param string $column_name The name of the column.
	 * @param int    $term_id The term ID.
	 * @return string Modified column content.
	 */
	public function gdi_render_service_type_column_content($content, $column_name, $term_id) {
		switch ($column_name) {
			case 'select_lobs':
				// Use term meta or fallback to ACF's get_field() for compatibility.
				$lob_id = isset($_GET['orderby']) ? get_term_meta($term_id, 'select_lobs', true) : get_field('select_lobs', "term_{$term_id}"); // phpcs:ignore WordPress.Security.NonceVerification
				if ($lob_id) {
					$lob_term = get_term($lob_id);
					$content = ($lob_term && !is_wp_error($lob_term)) ? esc_html($lob_term->name) : __('Invalid LOB', 'great-day-improvements');
				} else {
					$content = __('N/A', 'great-day-improvements');
				}
				break;
	
			case 'popular_service_type':
				$is_popular = get_field('popular_service_type', "term_{$term_id}");
				$content = $is_popular ? __('Yes', 'great-day-improvements') : __('No', 'great-day-improvements');
				break;
	
			case 'order_number':
				$order_number = get_field('order_number', "term_{$term_id}");
				$content = ($order_number !== null) ? absint($order_number) : __('N/A', 'great-day-improvements');
				break;
		}
		return $content;
	}
}

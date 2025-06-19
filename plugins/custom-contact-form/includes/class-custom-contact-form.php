<?php
/**
 * The file that defines the core plugin class
 *
 * A class definition that includes attributes and functions used across both the
 * public-facing side of the site and the admin area.
 *
 * @link       https://www.multidots.com
 * @since      1.0.0
 *
 * @package    Custom_Contact_Form
 * @subpackage Custom_Contact_Form/includes
 */

/**
 * The core plugin class.
 *
 * This is used to define internationalization, admin-specific hooks, and
 * public-facing site hooks.
 *
 * Also maintains the unique identifier of this plugin as well as the current
 * version of the plugin.
 *
 * @since      1.0.0
 * @package    Custom_Contact_Form
 * @subpackage Custom_Contact_Form/includes
 * @author     Multidots <support@multidots.com>
 */
class Custom_Contact_Form {

	/**
	 * The loader that's responsible for maintaining and registering all hooks that power
	 * the plugin.
	 *
	 * @since    1.0.0
	 * @access   protected
	 * @var      Custom_Contact_Form_Loader    $loader    Maintains and registers all hooks for the plugin.
	 */
	protected $loader;

	/**
	 * The unique identifier of this plugin.
	 *
	 * @since    1.0.0
	 * @access   protected
	 * @var      string    $plugin_name    The string used to uniquely identify this plugin.
	 */
	protected $plugin_name;

	/**
	 * The current version of the plugin.
	 *
	 * @since    1.0.0
	 * @access   protected
	 * @var      string    $version    The current version of the plugin.
	 */
	protected $version;

	/**
	 * The global settings of the plugin.
	 *
	 * @since    1.0.0
	 * @access   protected
	 * @var      array    $ccf_settings    The global settings of the plugin.
	 */
	protected $ccf_settings;

	/**
	 * Define the core functionality of the plugin.
	 *
	 * Set the plugin name and the plugin version that can be used throughout the plugin.
	 * Load the dependencies, define the locale, and set the hooks for the admin area and
	 * the public-facing side of the site.
	 *
	 * @since    1.0.0
	 */
	public function __construct() {
		if ( defined( 'CUSTOM_CONTACT_FORM_VERSION' ) ) {
			$this->version = CUSTOM_CONTACT_FORM_VERSION;
		} else {
			$this->version = '1.0.0';
		}
		$this->plugin_name = 'custom-contact-form';
		$this->ccf_settings = get_option( 'ccf_settings' );

		$this->load_dependencies();
		$this->set_locale();
		$this->define_admin_hooks();
		$this->define_public_hooks();
		add_action( 'init', array( $this, 'register_block' ) );
		add_action( 'rest_api_init', array( $this, 'contact_forms_register_routes' ) );

		add_action( 'wp_ajax_gdi_validate_form_submission', array( $this, 'gdi_validate_form_submission_callback' ) );
		add_action( 'wp_ajax_nopriv_gdi_validate_form_submission', array( $this, 'gdi_validate_form_submission_callback' ) );
	}

	/**
	 * Load the required dependencies for this plugin.
	 *
	 * Include the following files that make up the plugin:
	 *
	 * - Custom_Contact_Form_Loader. Orchestrates the hooks of the plugin.
	 * - Custom_Contact_Form_I18n. Defines internationalization functionality.
	 * - Custom_Contact_Form_Admin. Defines all hooks for the admin area.
	 * - Custom_Contact_Form_Public. Defines all hooks for the public side of the site.
	 *
	 * Create an instance of the loader which will be used to register the hooks
	 * with WordPress.
	 *
	 * @since    1.0.0
	 * @access   private
	 */
	private function load_dependencies() {

		/**
		 * The class responsible for orchestrating the actions and filters of the
		 * core plugin.
		 */
		require_once plugin_dir_path( __DIR__ ) . 'includes/class-custom-contact-form-loader.php';

		/**
		 * The class responsible for acf fields of the custom contact form plugin.
		 */
		require_once plugin_dir_path( __DIR__ ) . 'includes/class-custom-contact-form-acf.php';

		/**
		 * The class responsible for defining internationalization functionality
		 * of the plugin.
		 */
		require_once plugin_dir_path( __DIR__ ) . 'includes/class-custom-contact-form-i18n.php';

		/**
		 * The class responsible for defining all actions that occur in the admin area.
		 */
		require_once plugin_dir_path( __DIR__ ) . 'admin/class-custom-contact-form-admin.php';

		/**
		 * The class responsible for defining all actions that occur in the public-facing
		 * side of the site.
		 */
		require_once plugin_dir_path( __DIR__ ) . 'public/class-custom-contact-form-public.php';
                
                /**
		 * The class responsible for defining all actions that occur in the public-facing
		 * side of the site.
		 */
		require_once plugin_dir_path( __DIR__ ) . 'includes/class-custom-contact-form-admin-mail.php';
                require_once plugin_dir_path( __DIR__ ) . 'includes/class-custom-contact-form-autoresponder-mail.php';

		$this->loader = new Custom_Contact_Form_Loader();
	}

	/**
	 * Define the locale for this plugin for internationalization.
	 *
	 * Uses the Custom_Contact_Form_I18n class in order to set the domain and to register the hook
	 * with WordPress.
	 *
	 * @since    1.0.0
	 * @access   private
	 */
	private function set_locale() {

		$plugin_i18n = new Custom_Contact_Form_I18n();

		$this->loader->add_action( 'plugins_loaded', $plugin_i18n, 'load_plugin_textdomain' );
	}

	/**
	 * Register all of the hooks related to the admin area functionality
	 * of the plugin.
	 *
	 * @since    1.0.0
	 * @access   private
	 */
	private function define_admin_hooks() {

		$plugin_admin = new Custom_Contact_Form_Admin( $this->get_plugin_name(), $this->get_version() );

		$this->loader->add_action( 'admin_enqueue_scripts', $plugin_admin, 'enqueue_styles' );
		$this->loader->add_action( 'admin_enqueue_scripts', $plugin_admin, 'enqueue_scripts' );
	}

	/**
	 * Register all of the hooks related to the public-facing functionality
	 * of the plugin.
	 *
	 * @since    1.0.0
	 * @access   private
	 */
	private function define_public_hooks() {

		$plugin_public = new Custom_Contact_Form_Public( $this->get_plugin_name(), $this->get_version() );

		$this->loader->add_action( 'wp_enqueue_scripts', $plugin_public, 'enqueue_styles' );
		$this->loader->add_action( 'wp_enqueue_scripts', $plugin_public, 'enqueue_scripts' );
	}

	/**
	 * Run the loader to execute all of the hooks with WordPress.
	 *
	 * @since    1.0.0
	 */
	public function run() {
		$this->loader->run();
	}

	/**
	 * The name of the plugin used to uniquely identify it within the context of
	 * WordPress and to define internationalization functionality.
	 *
	 * @since     1.0.0
	 * @return    string    The name of the plugin.
	 */
	public function get_plugin_name() {
		return $this->plugin_name;
	}

	/**
	 * The reference to the class that orchestrates the hooks with the plugin.
	 *
	 * @since     1.0.0
	 * @return    Custom_Contact_Form_Loader    Orchestrates the hooks of the plugin.
	 */
	public function get_loader() {
		return $this->loader;
	}

	/**
	 * Retrieve the version number of the plugin.
	 *
	 * @since     1.0.0
	 * @return    string    The version number of the plugin.
	 */
	public function get_version() {
		return $this->version;
	}

	/**
	 * Register Block for contact form.
	 */
	public function register_block() {
		register_block_type(
			plugin_dir_path( __DIR__ ) . 'assets/build/js/blocks/contact-form',
			array(
				'render_callback' => array( $this, 'render_callback' ),
			)
		);
	}

	/**
	 * This function used to register custom endpoints.
	 */
	public function contact_forms_register_routes() {
		$version   = '2';
		$namespace = 'wp/v' . $version;

		register_rest_route(
			$namespace,
			'get-contact-form',
			array(
				'methods'             => \WP_REST_Server::CREATABLE,
				'callback'            => array( $this, 'get_contact_form' ),
				'permission_callback' => '__return_true',
			)
		);

		register_rest_route(
			$namespace,
			'update-contact-form',
			array(
				'methods'             => \WP_REST_Server::CREATABLE,
				'callback'            => array( $this, 'update_contact_form' ),
				'permission_callback' => '__return_true',
			)
		);
	}

	/**
	 * Get contact form
	 *
	 * @param object $request Rest API request.
	 *
	 * @return void|WP_REST_Response
	 */
	public function get_contact_form( $request ) {
		$parameters = $request->get_params();
		$post_id    = $parameters['postID'];
		if ( $post_id ) {
			$post_id           = intval( $post_id );
			$contact_form_data = get_post_meta( $post_id, '_contact_form_data', true );
			return new \WP_REST_Response(
				array(
					'success'           => true,
					'contact_form_data' => $contact_form_data,
				),
				200
			);
		} else {
			return;
		}
	}

	/**
	 * Add/Update contact form
	 *
	 * @param object $request Rest API request.
	 * @return void|WP_REST_Response
	 */
	public function update_contact_form( $request ) {
		$parameters      = $request->get_params();
		$post_id         = $parameters['postID'];
		$contactformdata = $parameters['contactFormData'];

		if ( $post_id ) {
			$post_id = intval( $post_id );
			update_post_meta( $post_id, '_contact_form_data', $contactformdata );
			return new \WP_REST_Response(
				array(
					'success'           => true,
					'contact_form_data' => $contactformdata,
				),
				200
			);
		} else {
			return;
		}
	}

	/**
	 * Save contact form response.
	 *
	 * @param mixed $form_fields Array of form fields.
	 */
	public function form_data_validation( $form_fields, $form_parsed_data ) {
		$response       = array();
		$response_error = array();
		$response_data  = array();

		if ( ! empty( $form_fields ) && is_array( $form_fields ) ) {
			foreach ( $form_fields as $field ) {
				$error         = array();
				$valid_res     = array();
				$field_type    = isset( $field['control'] ) ? $field['control'] : '';
				$name          = isset( $field['name'] ) ? $field['name'] : '';
				$label         = isset( $field['label'] ) ? $field['label'] : '';
				$multiple      = isset( $field['multiple'] ) && $field['multiple'] ? true : false;

				$skip_controls = array(
					'Google-Captcha',
					'Button',
					'Display Text',
				);

				$value = array();
				if ( ! empty( $field_type ) ) {
					if ( in_array( $field_type, $skip_controls, true ) ) {
						continue;
					}
					// When form name added with space, server data get with underscore.
					if ( strpos( $name, ' ' ) !== false ) {
						$name = str_replace( ' ', '_', $name );
					}
					switch ( $field_type ) {
						case 'Dropdown Select':
							$field_options = isset( $field['values'] ) ? $field['values'] : array();
							if( $multiple ) {
						
								$value = isset($form_parsed_data[$name]) ? filter_var($form_parsed_data[$name], FILTER_SANITIZE_FULL_SPECIAL_CHARS, FILTER_REQUIRE_ARRAY) : array();
								if ( ! empty( $field_options ) && ! empty( $value ) && is_array( $value ) ) {
									$temp_values = array();
									foreach ( $value as $single_val ) {
										$key           = array_search( $single_val, array_column( $field_options, 'value' ), true );
										$temp_values[] = $field_options[ $key ];
									}
									$value = $temp_values;
								}
							} else {
								$value = isset($form_parsed_data[$name]) ? filter_var($form_parsed_data[$name], FILTER_SANITIZE_FULL_SPECIAL_CHARS) : '';
								if ( ! empty( $field_options ) && ! empty( $value ) && '0' !== $value ) {
									$temp_values   = array();
									$key           = array_search( $value, array_column( $field_options, 'value' ), true );
									$temp_values[] = $field_options[ $key ];
									$value         = $temp_values;
								}
							}
							break;
						case 'Checkbox':
							$value = isset($form_parsed_data[$name]) ? filter_var($form_parsed_data[$name], FILTER_SANITIZE_FULL_SPECIAL_CHARS, FILTER_REQUIRE_ARRAY) : array();
							$field_options = isset( $field['values'] ) ? $field['values'] : array();
							if ( ! empty( $field_options ) && ! empty( $value ) && is_array( $value ) ) {
								$temp_values = array();
								foreach ( $value as $single_val ) {
									$key           = array_search( $single_val, array_column( $field_options, 'value' ), true );
									$temp_values[] = $field_options[ $key ];
								}
								$value = $temp_values;
							}
							break;
						case 'Radio':
							$value = isset($form_parsed_data[$name]) ? filter_var($form_parsed_data[$name], FILTER_SANITIZE_FULL_SPECIAL_CHARS) : '';
							$field_options = isset( $field['values'] ) ? $field['values'] : array();
							if ( ! empty( $field_options ) && ! empty( $value ) && '0' !== $value ) {
								$temp_values   = array();
								$key           = array_search( $value, array_column( $field_options, 'value' ), true );
								if ( ! empty( $key ) ) {
									$temp_values[] = $field_options[ $key ];
									$value         = $temp_values;
								}
							}

							break;
						case 'Consent':
							$value = isset($form_parsed_data[$name]) ? filter_var($form_parsed_data[$name], FILTER_SANITIZE_FULL_SPECIAL_CHARS) : '';
							break;
						default:
							$value = isset($form_parsed_data[$name]) ? trim(filter_var($form_parsed_data[$name], FILTER_SANITIZE_FULL_SPECIAL_CHARS)) : '';
							break;
					}
				}
				if ( isset( $value ) ) {
					$valid_res['name']  = $name;
					$valid_res['label'] = $label;
					$valid_res['value'] = $value;
					$valid_res['type']  = $field_type;
				}
				if ( ! empty( $error ) ) {
					$response_error = $error;
				}
				if ( ! empty( $valid_res ) ) {
					$response_data[] = $valid_res;
				}
			}
			$response['error_data'] = $response_error;
			$response['valid_res']  = $response_data;
		}
		return $response;
	}

	/**
	 * Form submission and validation check.
	 *
	 * @param int   $form_id Form ID.
	 * @param mixed $contact_data Contact data.
	 */
	public function gdi_validate_form_submission_callback() {
		// Retrieve submitted form values
		$form_data 	= filter_input(INPUT_POST, 'formData', FILTER_DEFAULT); // phpcs:ignore
		$response   = array();
		// Parse form data into an array
		parse_str($form_data, $form_parsed_data);
		$submit_form_id 	= isset($form_parsed_data['form_id']) ? filter_var($form_parsed_data['form_id'], FILTER_SANITIZE_NUMBER_INT) : null;
		$contact_page_id 	= isset($form_parsed_data['contact_page_id']) ? filter_var($form_parsed_data['contact_page_id'], FILTER_SANITIZE_NUMBER_INT) : null;

		// Retrieve contact data settings for form validation
		$contact_data = get_post_meta($submit_form_id, '_contact_form_data', true);

		// Initialize response fields
		$response_error = array();
		$captcha_error = true;

		// Proceed only if the contact data is set
		if (!empty($contact_data)) {
			
			// CAPTCHA verification setup
			$captcha_exists = false;
			if (is_array($contact_data)) {
				$form_columns = array_column($contact_data, 'control');
				$captcha_exists = array_search('Google-Captcha', $form_columns, true);
			}

			// Validate Google CAPTCHA if present in form
			if (false !== $captcha_exists) {
				$captcha_response = isset($form_parsed_data['g-recaptcha-response']) ? filter_var($form_parsed_data['g-recaptcha-response'], FILTER_SANITIZE_FULL_SPECIAL_CHARS) : '';
				$secret_key       = isset($this->ccf_settings['google_captcha_secretkey']) ? $this->ccf_settings['google_captcha_secretkey'] : '';
				
				// Send CAPTCHA verification request to Google
				$verify_response = vip_safe_wp_remote_get("https://www.google.com/recaptcha/api/siteverify?secret={$secret_key}&response={$captcha_response}", '', 3, 3, 20, array('sslverify' => false));

				if (!is_wp_error($verify_response)) {
					$response_data = json_decode(wp_remote_retrieve_body($verify_response), true);
					if (!empty($response_data['success'])) {
						$captcha_error = false;
					}
				}
			} else {
				// Skip CAPTCHA validation if not required
				$captcha_error = false;
			}

			// Validate form data based on contact data settings
			$response = $this->form_data_validation($contact_data, $form_parsed_data);
			
			// Set response data based on validation results and CAPTCHA status
			$response_error = isset($response['error_data']) ? $response['error_data'] : array();
			$valid_response = isset($response['valid_res']) ? $response['valid_res'] : array();
			
			if (empty($response_error) && !$captcha_error && !empty($valid_response) ) {
				
				$form_data = apply_filters('ccf_submission_lead_data', $valid_response, $submit_form_id);
				// Give filter to modify data before save.

				if ( isset( $this->ccf_settings['save_leads'] ) && 'true' === $this->ccf_settings['save_leads'] ) {
					if ( ! empty( $form_data ) ) {
						$lead_id = $this->ccf_submission_lead_save( $form_data, $submit_form_id, $contact_page_id );

						if ( $lead_id ) {
							// triggers when form lead is created.
							do_action( 'ccf_lead_created', $form_data, $submit_form_id, $lead_id );
						}
					}
				}

				// triggers when form is submitted.
				do_action( 'ccf_submission', $submit_form_id, $form_data );


				// Custom success message if defined
				$form_success_msg = function_exists('get_field') 
					? get_field('form_success_text', $submit_form_id) 
					: get_post_meta($submit_form_id, 'form_success_text', true);

				$response['submitted'] = true;
				$response['success_msg'] = !empty($form_success_msg) ? $form_success_msg : __('Thank you! Your form has been submitted successfully.', 'custom-contact-form');
			} else {
				// Handle errors, including CAPTCHA failure
				if ($captcha_error) {
					$response['error_data'] = array('err_msg' => __('Google Captcha Error', 'custom-contact-form'));
				}
				$response['submitted'] = false;
				$response['success_msg'] = '';
			}
		} else {
			
			// Handle cases where contact data is missing or invalid
			$response['submitted'] = false;
			$response['success_msg'] = '';
			$response['error_data'] = array('err_msg' => __('Form submission failed. Please try again later.', 'custom-contact-form'));
		}

		// Send JSON response back to the form
		wp_send_json($response);
	}

	/**
	 * This function use to save custom contact form lead.
	 *
	 * @param mixed $data Form data.
	 * @param int   $form_id Form ID.
	 * @param int   $page_id Form page ID.
	 */
	protected function ccf_submission_lead_save( $data, $form_id, $page_id ) {
		$page_title = get_post_field( 'post_title', $page_id );
		$lead_title = 'Lead #' . $page_title;
		$post_args  = array(
			'post_type'   => 'contact-form-leads',
			'post_title'  => $lead_title,
			'post_status' => 'publish',
		);

		$lead_id = wp_insert_post( $post_args );
		if ( ! empty( $lead_id ) && ! is_wp_error( $lead_id ) ) {
			wp_update_post(
				array(
					'ID'         => $lead_id,
					'post_title' => $lead_title . " [$lead_id]",
				)
			);

			update_post_meta( $lead_id, 'contact_form_id', $form_id );
			update_post_meta( $lead_id, 'contact_page_id', $page_id );
			update_post_meta( $lead_id, 'contact_lead_details', $data );
			
			if ( is_array( $data ) ) {
				foreach ( $data as $value ) {
					if ( isset( $value['name'] ) && ! empty( $value['name'] ) && isset( $value['value'] ) ) {
						$meta_key = $value['name'];
						update_post_meta( $lead_id, $meta_key, $value );
					}
				}
			}
		} else {
			$lead_id = false;
		}
		return $lead_id;
	}

	/**
	 * This function use to send admin email.
	 *
	 * @param mixed $data Form data.
	 * @param int   $form_id Form ID.
	 * @param int   $page_id Form page ID.
	 */
	protected function ccf_send_admin_email( $data, $form_id, $page_id ) {
		$page_link = get_the_permalink( $page_id );

		// To emails.
		$to_email = get_option( 'admin_email' );

		// Email Subject.
		$subject = 'Contact form lead';

		ob_start();
		?>
			<html>
				<head>
					<style>
					</style>
				</head>
				<body>
					<div class="email-footer-note">
					</div>
					<div class="email-main">
						<div class="contact-form admin-email" style="padding:10px;border:solid 1px #000000">
							<p class="intro-text">We have received new lead from the below page:</p>
							<p class="contact-page"><?php echo esc_url( $page_link ); ?></p>
							<?php
							if ( is_array( $data ) ) {
								foreach ( $data as $value ) {
									$label = isset( $value['label'] ) ? $value['label'] : '';
									$value = isset( $value['value'] ) ? $value['value'] : '';
									if ( empty( $label ) ) {
										continue;
									}
									?>
										<p><strong><?php echo esc_html( $label ); ?></strong>: <?php echo esc_html( $value ); ?></p>
									<?php
								}
							}
							?>
						</div>
						<div class="email-footer-note">
						</div>
					</div>
				</body>
			</html>
			<?php
			$content   = ob_get_clean();
			$headers   = array();
			$headers[] = 'Content-Type: text/html; charset=UTF-8';

			wp_mail( $to_email, $subject, $content, $headers ); //phpcs:ignore
	}

	/**
	 * This function use to send customer email.
	 *
	 * @param mixed $data Form data.
	 * @param int   $form_id Form ID.
	 */
	protected function ccf_send_customer_email( $data, $form_id ) {
		$email         = filter_input( INPUT_POST, 'email', FILTER_SANITIZE_EMAIL );
		$email_address = filter_input( INPUT_POST, 'email_address', FILTER_SANITIZE_EMAIL );

		$to_email = ! empty( $email ) ? $email : $email_address;

		// Email Subject.
		$subject = function_exists( 'get_field' ) ? get_field( 'email_subject', $form_id ) : '';
		$subject = ! empty( $subject ) ? $subject : 'Thank you for contacting us!';

		ob_start();
		?>
		<html>
			<head>
				<style>
				</style>
			</head>
			<body>
				<div class="email-footer-note">
				</div>
				<div class="email-main">
					<div class="contact-form admin-email" style="padding:10px;border:solid 1px #000000">
						<p>Thank you for reaching out. Our team will be reaching out to you shortly.</p>
					</div>
					<div class="email-footer-note">
					</div>
				</div>
			</body>
		</html>
		<?php
		$content   = ob_get_clean();
		$headers   = array();
		$headers[] = 'Content-Type: text/html; charset=UTF-8';
		wp_mail( $to_email, $subject, $content, $headers ); // phpcs:ignore
	}

	/**
	 * Render callback.
	 *
	 * @param mixed $attributes Attributes array.
	 */
	public function render_callback( $attributes ) {
		$selected_form    = ! empty( $attributes['form_id'] ) ? (int) $attributes['form_id'] : '';

		if ( empty( $selected_form ) ) {
			return '<p>Please select any contact form.</p>';
		}

		if ( empty( $this->ccf_settings ) ) {
			$this->ccf_settings = get_option( 'ccf_settings' );
		}

		$contact_data = get_post_meta( $selected_form, '_contact_form_data', true );
		$class_name   = isset( $attributes['className'] ) && ! empty( $attributes['className'] ) ? $attributes['className'] : '';

		$class_name = $class_name . 'gdi-custom-form-block';

		$page_id              = get_the_ID();
		$form_name            = get_post_field( 'post_name', $selected_form );
		$form_heading         = function_exists( 'get_field' ) ? get_field( 'form_heading', $selected_form ) : get_post_meta( $selected_form, 'form_heading', true );
		$nonce                = wp_create_nonce( 'ccf-submit' );
		$form_action_same_url = get_permalink();
		ob_start();
		?>
		<div class="contact-form-loader"></div>
		<div class= "wp-block-contact-form <?php echo esc_attr( $class_name ); ?>">
			<div class="wp-block-contact-form-heading">
			<?php
			echo wp_kses_post( $form_heading );
			?>
			</div>
			<?php
			

			$current_url     = get_permalink( get_the_ID() );
			$query_string    = filter_input( INPUT_SERVER, 'QUERY_STRING', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$current_url     = ! empty( $query_string ) ? $current_url . '?' . html_entity_decode( $query_string ) : $current_url;
			?>
			<div class="contact-form-message">
				
			</div>
			<form id="form_<?php echo esc_attr( $selected_form ); ?>" name="form_<?php echo esc_attr( $selected_form ); ?>" class="contact-form <?php echo esc_attr( $form_name ); ?>" action="/" method="POST" enctype="multipart/form-data">
				<input type="hidden" name="form_id" value="<?php echo esc_attr( $selected_form ); ?>">
				<input type="hidden" name="page_url" value="<?php echo esc_url( $form_action_same_url ); ?>">
				<input type="hidden" name="current_url" value="<?php echo esc_url( $current_url ); ?>">
				<input type="hidden" name="referer_url" value="<?php echo esc_url( wp_get_referer() ); ?>">
				<input type="hidden" name="contact_page_id" value="<?php echo esc_attr( $page_id ); ?>">
				<input type="hidden" name="action" value="contact_form_response">
				<input type="hidden" name="ccf_submit_nonce" value="<?php echo esc_attr( $nonce ); ?>">
				<?php

				if ( ! empty( $contact_data ) && isset( $contact_data ) && is_array( $contact_data ) ) {
					$button_wrap = false;
					foreach ( $contact_data as $key => $item ) {
						$field_arr   = $item;
						$field_value = '';
						if ( $field_arr['required'] ) {
							$required_field = '*';
							$required_class = ' required';
						} else {
							$required_field = '';
							$required_class = '';
						}
						if ( isset( $field_arr['className'] ) && ! empty( $field_arr['className'] ) ) {
							$required_class = $required_class . ' ' . $field_arr['className'];
						}

						if ( isset( $field_arr['name'] ) && ! empty( $field_arr['name'] ) ) {
							$field_value = filter_input( INPUT_POST, $field_arr['name'], FILTER_SANITIZE_FULL_SPECIAL_CHARS );
							$field_value = apply_filters( 'ccf_field_value', $field_value, $field_arr['name'], $selected_form );
						} else {
							$field_value = '';
						}

						if ( isset( $field_arr['disabled'] ) && $field_arr['disabled'] && ! empty( $field_value ) ) {
							$disabled = ' readonly';
						} else {
							$disabled = '';
						}

						if ( 'Text Input' === $field_arr['control'] ) {
							$input_type  = isset( $field_arr['type'] ) ? $field_arr['type'] : 'text';
							$input_class = '';
							// Prevent html5 date field.
							if ( 'date' === $input_type ) {
								$input_type  = 'text';
								$input_class = 'datepicker';
							}
							if ( empty( $field_value ) && isset( $input_type ) && 'email' === $input_type ) {
								$field_value = filter_input( INPUT_GET, 'email', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
							}
							?>
								<div class="field-wrap<?php echo esc_attr( $required_class ); ?>">
									<div class="field-container">
										<label class="field-label" for="<?php echo esc_attr( $field_arr['id'] ); ?>"><?php ( ! empty( $required_field ) ? printf( '<span>%s</span>', esc_html( $required_field ) ) : '' ); ?><?php echo esc_html( $field_arr['label'] ); ?></label>
										<input type="<?php echo esc_attr( $input_type ); ?>" name="<?php echo esc_attr( $field_arr['id'] ); ?>" id="<?php echo esc_attr( $field_arr['id'] ); ?>" class="<?php echo esc_attr( $input_class ); ?>" value="<?php echo esc_attr( $field_value ); ?>" placeholder="<?php echo esc_attr( $field_arr['label'] ); ?><?php echo esc_attr( $required_field ); ?>"<?php echo esc_attr( $disabled ); ?>>
									</div>
								</div>
							<?php
						} elseif ( 'Text Area' === $field_arr['control'] ) {
							?>
								<div class="field-wrap<?php echo esc_attr( $required_class ); ?>">
									<div class="field-container">
										<label class="field-label" for="<?php echo esc_attr( $field_arr['id'] ); ?>"><?php ( ! empty( $required_field ) ? printf( '<span>%s</span>', esc_html( $required_field ) ) : '' ); ?><?php echo esc_html( $field_arr['label'] ); ?></label>
										<textarea type="textarea"rows="4" class="form-control" name="<?php echo esc_attr( $field_arr['id'] ); ?>" id="<?php echo esc_attr( $field_arr['id'] ); ?>" placeholder="<?php echo esc_attr( $field_arr['label'] ); ?><?php echo esc_attr( $required_field ); ?>"<?php echo esc_attr( $disabled ); ?>><?php echo esc_html( $field_value ); ?></textarea>
									</div>
								</div>
							<?php
						} elseif ( 'Dropdown Select' === $field_arr['control'] ) {

							$field_options = $field_arr['values'];
							if ( $field_arr['multiple'] ) {
								$multiple = 'multiple';
								$filter_name = $field_arr['id'] . '[]';
								$field_value = filter_input( INPUT_POST, $field_arr['name'], FILTER_DEFAULT, FILTER_REQUIRE_ARRAY ); // phpcs:ignore
							} else {
								$multiple = '';
								$filter_name = $field_arr['id'];
								$field_value = filter_input( INPUT_POST, $field_arr['name'], FILTER_SANITIZE_FULL_SPECIAL_CHARS );
							}

							if ( ! empty( $field_options ) ) {
								?>
									<div class="field-wrap<?php echo esc_attr( $required_class ); ?>">
										<div class="field-container">
											<label class="field-label" for="<?php echo esc_attr( $field_arr['id'] ); ?>"><?php ( ! empty( $required_field ) ? printf( '<span>%s</span>', esc_html( $required_field ) ) : '' ); ?><?php echo esc_html( $field_arr['label'] ); ?></label>
											<select name="<?php echo esc_attr( $filter_name ); ?>" id="<?php echo esc_attr( $field_arr['id'] ); ?>"<?php echo esc_attr( $multiple ); ?><?php echo esc_attr( $disabled ); ?>>
											<?php
											$count_field_options = count( $field_options );
											for ( $i = 0; $i < $count_field_options; $i++ ) {
												$options = trim( $field_options[ $i ]['value'] ) === '-' ? '' : $field_options[ $i ]['value'];
												if( $field_arr['multiple'] ) {
													$selected_key = ! empty( $field_value ) && is_array( $field_value ) ? array_search( $field_options[ $i ]['value'], $field_value, true ) : array();
													?>
														<option value="<?php echo esc_attr( trim( $options ) ); ?>" <?php isset( $field_value[ $selected_key ] ) ? selected( $field_value[ $selected_key ], $field_options[ $i ]['value'] ) : ''; ?>><?php echo esc_html( $field_options[ $i ]['text'] ); ?></option>
													<?php
												} else {
													?>
														<option value="<?php echo esc_attr( trim( $options ) ); ?>" <?php selected( $field_value, $field_options[ $i ]['value'] ); ?>><?php echo esc_html( $field_options[ $i ]['text'] ); ?></option>
													<?php
												}
											}
											?>
											</select>
											<?php
											if ( ! empty( $field_arr['otherText'] ) ) { ?>
												<label class="field-label conditional-visibility" style="display:none; margin-top: 10px;" for="<?php echo esc_attr( $field_arr['id'] . '-other' ); ?>"><?php echo esc_html( $field_arr['otherText'] ); ?></label>
												<input style="display:none" name="<?php echo esc_attr( $filter_name . '-other' ); ?>" id="<?php echo esc_attr( $field_arr['id'] . '-other' ); ?>">
											<?php }
											?>
										</div>
									</div>
								<?php
							}
						} elseif ( 'Radio' === $field_arr['control'] ) {
								$field_options = $field_arr['values'];
								if ( ! empty( $field_options ) ) {
									?>
										<div class="field-wrap<?php echo esc_attr( $required_class ); ?>">
											<div class="field-container">
												<span class="field-label"><?php ( ! empty( $required_field ) ? printf( '<span>%s</span>', esc_html( $required_field ) ) : '' ); ?><?php echo esc_html( $field_arr['label'] ); ?></span>
												<div class="radio-group">
													<?php
													$count_field_options = count( $field_options );
													for ( $i = 0; $i < $count_field_options; $i++ ) {
														?>
														<div class="formbuilder-radio">
															<input name="<?php echo esc_attr( $field_arr['id'] ); ?>" id="<?php echo esc_attr( $field_arr['id'] . $i ); ?>" type="radio" value="<?php echo esc_attr( $field_options[ $i ]['value'] ); ?>" <?php checked( $field_value, $field_options[ $i ]['value'] ); ?>>
															<label for="<?php echo esc_attr( $field_arr['id'] . $i ); ?>"><?php echo esc_html( $field_options[ $i ]['text'] ); ?></label>
														</div>
														<?php
													}
													?>
												</div>
											</div>
										</div>
									<?php
								}
						} elseif ( 'Checkbox' === $field_arr['control'] ) {
								$field_options = $field_arr['values'];
								$field_value   = filter_input( INPUT_POST, $field_arr['name'], FILTER_SANITIZE_FULL_SPECIAL_CHARS, FILTER_REQUIRE_ARRAY );
							if ( ! empty( $field_options ) ) {
								?>
									<div class="field-wrap<?php echo esc_attr( $required_class ); ?>">
										<div class="field-inner">
											<div class="field-container">
												<span class="field-label"><?php ( ! empty( $required_field ) ? printf( '<span>%s</span>', esc_html( $required_field ) ) : '' ); ?><?php echo esc_html( $field_arr['label'] ); ?></span>
												<div class="checkbox-group">
													<?php
													$count_field_options = count( $field_options );
													for ( $i = 0; $i < $count_field_options; $i++ ) {
														$selected_key = ! empty( $field_value ) && is_array( $field_value ) ? array_search( $field_options[ $i ]['value'], $field_value, true ) : array();
														?>
														<div class="formbuilder-checkbox">
															<input name="<?php echo esc_attr( $field_arr['id'] ); ?>[]" id="<?php echo esc_attr( $field_arr['id'] . $i ); ?>" type="checkbox" value="<?php echo esc_attr( $field_options[ $i ]['value'] ); ?>"<?php isset( $field_value[ $selected_key ] ) ? checked( $field_value[ $selected_key ], $field_options[ $i ]['value'] ) : ''; ?>>
															<label for="<?php echo esc_attr( $field_arr['id'] . $i ); ?>"><?php echo esc_html( $field_options[ $i ]['text'] ); ?></label>
														</div>
														<?php
													}
													?>
												</div>
											</div>
										</div>
									</div>
								<?php
							}
						} elseif ( 'Consent' === $field_arr['control'] ) {
							$checked = ( $field_value === $field_arr['value'] ) || $field_arr['checked'];
							?>
								<div class="field-wrap<?php echo esc_attr( $required_class ); ?>">
									<div class="field-inner">
										<div class="field-container">
											<p class="field-label consent-label"><?php echo wp_kses_post( $field_arr['label'] ); ?><?php ( ! empty( $required_field ) ? printf( '<span>%s</span>', esc_html( $required_field ) ) : '' ); ?></p>
											<div class="checkbox-group">
												<div class="formbuilder-checkbox">
													<input name="<?php echo esc_attr( $field_arr['name'] ); ?>" id="<?php echo esc_attr( $field_arr['id'] ); ?>" type="checkbox" value="<?php echo esc_attr( $field_arr['value'] ); ?>" <?php checked( $checked, true ); ?>>
													<label for="<?php echo esc_attr( $field_arr['id'] ); ?>"><?php echo wp_kses_post( $field_arr['text'] ); ?></label>
												</div>
											</div>
										</div>
									</div>
								</div>
							<?php

						} elseif ( 'File Upload' === $field_arr['control'] ) {
								$upload_options = $field_arr['uploadOptions'];
								$allowed_type   = array();
							foreach ( $upload_options as $key => $val ) {
								if ( $val ) {
									$allowed_type[] = $key;
								}
							}
								$button1      = str_replace( ' ', '', $field_arr['button1'] );
								$allowed_type = implode( ', ', $allowed_type );
							?>
								<div class="field-wrap<?php echo esc_attr( $required_class ); ?>">
									<div class="field-container">
										<span class="field-label"><?php ( ! empty( $required_field ) ? printf( '<span>%s</span>', esc_html( $required_field ) ) : '' ); ?><?php echo esc_html( $field_arr['label'] ); ?></span>
										<div class="field-group">
											<div class="file-upload-wrap">
												<label for="en_filename" class="screen-reader-text">en_filename</label>
												<input type="text" id="en_filename" class="filename" readOnly="true"  />
												<label for="<?php echo esc_attr( $field_arr['id'] ); ?>" class="screen-reader-text"><?php echo esc_html( $field_arr['id'] ); ?></label>
												<input type="file" multiple name="<?php echo esc_attr( $field_arr['id'] ); ?>[]" id="<?php echo esc_attr( $field_arr['id'] ); ?>" class="form-control file-upload"   allowed-file-type="<?php echo esc_attr( $allowed_type ); ?>" onchange="Handlechange(this.id);" />
											</div>
											<div class="button-wrap">
												<label for="<?php echo esc_attr( $button1 ); ?>" class="screen-reader-text"><?php echo esc_html( $field_arr['id'] ); ?></label>
												<input type="button" name="<?php echo esc_attr( $button1 ); ?>" value="<?php echo esc_attr( $field_arr['button1'] ); ?>" onclick="HandleBrowseClick(this.id);" id="<?php echo esc_attr( $button1 ); ?>" class="button button-primary" />
											</div>
										</div>
									</div>
								</div>
							<?php
						} elseif ( 'Hidden' === $field_arr['control'] ) {
							$hidden_value_from_post = filter_input( INPUT_POST, $field_arr['name'], FILTER_SANITIZE_FULL_SPECIAL_CHARS );
							$hidden_value_from_get  = filter_input( INPUT_GET, $field_arr['name'], FILTER_SANITIZE_FULL_SPECIAL_CHARS );
							$hidden_value           = '';
							if ( isset( $hidden_value_from_post ) && ! empty( $hidden_value_from_post ) ) {
								$hidden_value = $hidden_value_from_post;
							} elseif ( isset( $hidden_value_from_get ) && ! empty( $hidden_value_from_get ) ) {
								$hidden_value = $hidden_value_from_get;
							} else {
								$hidden_value = isset( $field_arr['value'] ) ? $field_arr['value'] : '';
							}
							?>
							<input type='hidden' name="<?php echo esc_attr( $field_arr['name'] ); ?>" value="<?php echo esc_attr( $hidden_value ); ?>">
							<?php
						} elseif ( 'Google-Captcha' === $field_arr['control'] ) {
							?>
							<div class="field-wrap google-captcha<?php echo esc_attr( $required_class ); ?>">
								<div class="field-container">
									<div class="captcha-field" id="captcha-field">
									</div>
								</div>
							</div>
							<?php
						} elseif ( 'Display Text' === $field_arr['control'] ) {
							?>
							<div class="field-wrap text<?php echo esc_attr( $required_class ); ?>">
								<div class="field-container">
									<?php echo wp_kses_post( $field_arr['text'] ); ?>
								</div>
							</div>
							<?php
						} 
						
						if ( 'Button' === $field_arr['control'] && ! empty( $field_arr['name'] ) ) {
							if ( false === $button_wrap ) {
								?>
								<div class="button-wrap">
								<?php
								$button_wrap = true;
							}
							?>
							<button type="<?php echo esc_attr( $field_arr['button_type'] ); ?>" value="<?php echo esc_attr( $field_arr['label'] ); ?>" id="<?php echo esc_attr( $field_arr['id'] ); ?>" name="<?php echo esc_attr( $field_arr['name'] ); ?>" class="button btn btn-default"><?php echo esc_html( $field_arr['label'] ); ?></button>
							<?php
							if ( array_key_last( $contact_data ) === $key ) {
								?>
								</div>
								<?php
							}
						}
					}
				}
				?>
			</form>
		</div>
		<?php
		$html = ob_get_clean();

		return $html;
	}
}

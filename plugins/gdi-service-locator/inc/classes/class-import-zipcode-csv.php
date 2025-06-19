<?php
/**
 * Register Import Zipcode CSV.
 *
 * @package gdi-service-locator
 */

 namespace GDI_Service_Locator\Inc;

 use GDI_Service_Locator\Inc\Traits\Singleton;

/**
 * Class Import_Zipcode_Csv
 */
class Import_Zipcode_Csv {
	use Singleton;

	/**
	 * The parameters for the import.
	 *
	 * @var array $params
	 */
	private $params;
	/**
	 * The file to import.
	 *
	 * @var string $file
	 */
	private $file;


	/**
	 * The raw keys from the CSV file.
	 *
	 * @var array $raw_keys
	 */
	private $raw_keys;

	/**
	 * The start position of the file.
	 *
	 * @var int $start_pos
	 */
	private $start_pos = 0;

	/**
	 * The raw data from the CSV file.
	 *
	 * @var array $raw_data
	 */
	private $raw_data = array();

	/**
	 * The file positions.
	 *
	 * @var array $file_positions
	 */
	private $file_positions = array();

	/**
	 * The file position.
	 *
	 * @var int $file_position
	 */
	private $file_position;

	/**
	 * The mapped keys.
	 *
	 * @var array $mapped_keys
	 */
	private $mapped_keys = array();

	/**
	 * The parsed data.
	 *
	 * @var array $parsed_data
	 */
	private $parsed_data = array();

	/**
	 * The errors.
	 *
	 * @var array $errors
	 */
	private $errors = array();

	/**
	 * The proccessed rows.
	 *
	 * @var int $proccessed_rows
	 */
	private $proccessed_rows = 0;

	/**
	 * Construct method.
	 *
	 * @param array $params The parameters for the import.
	 */
	protected function __construct( $params = array() ) {
		$default_args = array(
			'start_pos'        => 0, // File pointer start.
			'end_pos'          => -1, // File pointer end.
			'lines'            => 500, // Max lines to read.
			'mapping'          => array(), // Column mapping. csv_heading => schema_heading.
			'parse'            => false, // Whether to sanitize and format data.
			'delimiter'        => ',', // CSV delimiter.
			'prevent_timeouts' => true, // Check memory and time usage and abort if reaching limit.
			'enclosure'        => '"', // The character used to wrap text in the CSV.
			'escape'           => "\0", // PHP uses '\' as the default escape character. This is not RFC-4180 compliant. This disables the escape character.
		);

		$this->params = wp_parse_args( $params, $default_args );
		// load class.
		$this->setup_hooks();
	}

	/**
	 * To register action/filter.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	protected function setup_hooks() {

		/**
		 * Actions.
		 */
		add_action( 'admin_enqueue_scripts', array( $this, 'enqueue_admin_scripts' ) );
		add_action( 'admin_menu', array( $this, 'register_admin_menu' ) );
		add_action( 'wp_ajax_csv_upload', array( $this, 'handle_csv_upload' ) );
		add_action( 'wp_ajax_csv_import', array( $this, 'handle_csv_import' ) );
	}

	/**
	 * Register the admin menu.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function register_admin_menu() {
		add_submenu_page(
			'edit.php?post_type=services',
			esc_html__( 'Import Zipcode Data', 'gdi-service-locator' ),
			esc_html__( 'Import Zipcode Data', 'gdi-service-locator' ),
			'manage_options',
			'import-zipcode-data',
			array( $this, 'render_zipcode_import_page' )
		);
	}

	/**
	 * Enqueue admin scripts.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function enqueue_admin_scripts() {
		wp_enqueue_script( 'csv-import-script', GDI_SERVICE_LOCATOR_URL . 'assets/build/csvimport.js', array( 'jquery' ), time(), true );
		wp_localize_script(
			'csv-import-script',
			'csvImport',
			array(
				'ajax_url'         => admin_url( 'admin-ajax.php' ),
				'csv_upload_nonce' => wp_create_nonce( 'csv_upload_nonce' ),
				'csv_import_nonce' => wp_create_nonce( 'csv_import_nonce' ),
			)
		);
	}

	/**
	 * Display the admin page content.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function render_zipcode_import_page() {
		?>
		<div class="wrap">
			
				<h1 class="wp-heading-inline"><?php esc_html_e('Import Zipcode Data', 'gdi-service-locator'); ?></h1>
				
				<div class="zipcode-header-wrap">
					<p><?php esc_html_e('Use this page to import zipcode data from a CSV file into the database. Please ensure that your CSV file is formatted correctly to avoid errors during the import process.', 'gdi-service-locator'); ?></p>
					<p><?php esc_html_e('The CSV file should contain the following columns: Zipcode, City, State, County. Each entry should be on a new line.', 'gdi-service-locator'); ?></p>
					<p><?php esc_html_e('You can download a sample CSV file here: ', 'gdi-service-locator'); ?>
						<a href="<?php echo esc_url(GDI_SERVICE_LOCATOR_URL . 'assets/library/files/sample_zipcode.csv'); ?>" target="_blank"><?php esc_html_e('Sample CSV File', 'gdi-service-locator'); ?></a>
					</p>
				</div>
			<p><strong><?php esc_html_e('Please note that only CSV files are accepted for import.', 'gdi-service-locator'); ?></strong></p>
			<div class="import-csv-container">
				<div class="csv-form-container">
					<form id="csv-import-form" method="post" enctype="multipart/form-data">
						<input type="hidden" name="action" value="import_csv">
						<?php wp_nonce_field( 'csv_importer_nonce', 'csv_importer_nonce_field' ); ?>
						<!-- File Upload Section -->
						<div class="file-upload">
							<label for="import">Choose a CSV file from your computer:</label>
							<div class="file-input-wrapper">
								<input type="file" id="import" name="import" accept=".csv" required>
							</div>
							<span class="error"></span>
						</div>
						<div id="csv-import-error" class="csv-import-error"></div>
						<button type="button" id="csv-import-continue" class="button button-primary" disabled><?php esc_html_e( 'Import', 'gdi-service-locator' ); ?></button>
						<!-- Progress Bar Section -->
						<div class="progress-container" id="progressContainer">
							<div class="progress-bar" id="progressBar"></div>
						</div>
					</form>
				</div>
				<div id="csv-import-result">
					<div class="imported import-result">
						<h3>Imported</h3>
						<ul></ul>
					</div>
					<div class="updates import-result">
						<h3>Updated</h3>
						<ul></ul>
					</div>
					<div class="errors import-result">
						<h3>Errors</h3>
						<ul></ul>
					</div>
				</div>
				
			</div>
		</div>
		<?php
	}

	/**
	 * Handle CSV import via AJAX.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function handle_csv_upload() {
		check_ajax_referer('csv_upload_nonce', 'nonce');
	
		if (!isset($_FILES['import'])) {
			wp_send_json_error(array('message' => __('No file uploaded.', 'gdi-service-locator')));
		}
	
		$import = $_FILES['import']; // @codingStandardsIgnoreLine.
	
		// Define valid file types for CSV
		$valid_filetypes = apply_filters(
			'gdi_import_valid_filetypes',
			array(
				'csv' => 'text/csv',
				'txt' => 'text/plain', // You may want to allow .txt as well
			)
		);
	
		// Check the file type
		$filetype = wp_check_filetype(wp_unslash($import['name']), $valid_filetypes); // @codingStandardsIgnoreLine.
	
		if (!$filetype['ext'] || !in_array($filetype['type'], $valid_filetypes, true)) {
			wp_send_json_error(array('message' => __('Invalid file type.', 'gdi-service-locator')));
		}
	
		// Check for upload errors.
		if (UPLOAD_ERR_OK !== $import['error']) {
			wp_send_json_error(array('message' => __('File upload error.', 'gdi-service-locator')));
		}
	
		$overrides = array(
			'test_form' => false,
			'mimes'     => $valid_filetypes,
		);
	
		$upload = wp_handle_upload($import, $overrides);
	
		if (isset($upload['error'])) {
			wp_send_json_error(
				array(
					'error_type' => 'upload',
					'message'    => $upload['error'],
				)
			);
		}
	
		wp_send_json_success(
			array(
				'file'    => $upload['file'],
				'message' => __('File uploaded successfully.', 'gdi-service-locator'),
			)
		);
	}

	/**
	 * Handle CSV import via AJAX.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	public function handle_csv_import() {
		check_ajax_referer( 'csv_import_nonce', 'nonce' );
		$file            = filter_input( INPUT_POST, 'file', FILTER_SANITIZE_SPECIAL_CHARS );
		$file_position   = filter_input( INPUT_POST, 'file_position', FILTER_SANITIZE_NUMBER_INT );
		$processed_rows  = filter_input( INPUT_POST, 'processed_rows', FILTER_SANITIZE_NUMBER_INT );

		if ( ! isset( $file ) ) {
			wp_send_json_error( array( 'message' => __( 'No file uploaded.', 'gdi-service-locator' ) ) );
		}

		if ( ! file_exists( $file ) ) {
			wp_send_json_error( array( 'message' => __( 'File does not exist.', 'gdi-service-locator' ) ) );
		}

		if ( ! empty( $processed_rows ) && 0 !== $processed_rows ) {
			$this->proccessed_rows = $processed_rows;
		}

		// Get the original end position of the CSV file.
        $handle = fopen( $file, 'r' ); // @codingStandardsIgnoreLine.
		if ( false === $handle ) {
			wp_send_json_error( array( 'message' => __( 'Unable to open file.', 'gdi-service-locator' ) ) );
		}

		fseek( $handle, 0, SEEK_END ); // phpcs:ignore
		$file_end_position = ftell( $handle );
		fclose( $handle ); // phpcs:ignore

		$this->file                      = $file;
		$this->params['start_pos']       = (int) $file_position;
		$this->params['end_pos']         = $file_end_position;
		$this->params['mapping']         = $this->map_import_keys();

		$this->read_file();
	}
	

	/**
	 * Map the import keys.
	 *
	 * @return array The mapping of keys.
	 * @since 1.0.0
	 */
	protected function map_import_keys() {
		$mapping = array();
		$mapping = array(
			'Zipcode' => 'zipcode',
			'City'    => 'city',
			'State'   => 'state',
			'County'  => 'county',
		);

		return $mapping;
	}

	/**
	 * Read the CSV file.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	protected function read_file() {
		$import_done = 'continue';
		$percentage  = 0;
        $handle = fopen( $this->file, 'r' ); // @codingStandardsIgnoreLine.

		if ( false !== $handle ) {
            $this->raw_keys = array_map( 'trim', fgetcsv( $handle, 0, $this->params['delimiter'], $this->params['enclosure'], $this->params['escape'] ) ); // @codingStandardsIgnoreLine

			// Remove line breaks in keys, to avoid mismatch mapping of keys.
			$this->raw_keys = $this->gdi_clean( wp_unslash( $this->raw_keys ) );

			$file_end_position = $this->params['end_pos'];
			if ( 0 !== $this->params['start_pos'] ) {
				fseek( $handle, (int) $this->params['start_pos'] );
			}

			while ( 1 ) {
				$row = fgetcsv( $handle, 0, $this->params['delimiter'], $this->params['enclosure'], $this->params['escape'] ); // @codingStandardsIgnoreLine

				if ( false !== $row ) {
					$this->raw_data[]                                 = $row;
					$this->file_positions[ count( $this->raw_data ) ] = ftell( $handle );

					if ( ( $this->params['end_pos'] > 0 && ftell( $handle ) >= $this->params['end_pos'] ) || 0 === --$this->params['lines'] ) {
						break;
					}
				} else {
					break;
				}
			}

			$this->file_position = ftell( $handle );

			fclose( $handle );

			$percentage = ( $this->file_position / $file_end_position ) * 100;
			if ( $file_end_position <= $this->file_position ) {
				$import_done = 'done';
			}

			$this->set_mapped_keys();

			// Parse the data if no errors.
			if ( empty( $this->errors ) ) {
				$this->set_parsed_data();
			} else {
				$import_done = 'error';
			}

			$import_result = $this->import();
		}

		wp_send_json_success(
			array(
				'mappingErrors'     => $this->errors,
				'file_position'     => $this->file_position,
				'file_end_position' => $file_end_position,
				'progress'          => round( $percentage, 0 ),
				'message'           => 'Importing...',
				'processed_rows'    => $this->proccessed_rows,
				'importStatus'      => $import_done,
				'importResult'      => $import_result,
			)
		);
	}

	/**
	 * Set the mapped keys.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	protected function set_mapped_keys() {
		$mapping = $this->params['mapping'];
		foreach ( $this->raw_keys as $key ) {
			$key = trim( $this->gdi_clean( $key ) );
			$key = preg_replace( '/[\x00-\x1F\x80-\xFF]/', '', $key );
			if ( isset( $mapping[ $key ] ) ) {
				$this->mapped_keys[] = $mapping[ $key ];
			} else {
				$this->errors[] = 'Missing mapping for key: ' . $key;
				break;
			}
		}
	}

	/**
	 * Set the parsed data.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	protected function set_parsed_data() {
		foreach ( $this->raw_data as $row ) {
			$parsed_row = array();
			foreach ( $row as $key => $value ) {
				$parsed_row[ $this->mapped_keys[ $key ] ] = $value;
			}
			$this->parsed_data[] = $parsed_row;
		}
	}

	/**
	 * Clean the data.
	 *
	 * @param mixed $value The variable to clean.
	 * @return mixed
	 * @since 1.0.0
	 */
	protected function gdi_clean( $value ) {
		if ( is_array( $value ) ) {
			return array_map( array( $this, 'gdi_clean' ), $value );
		} else {
			return is_scalar( $value ) ? sanitize_text_field( $value ) : $value;
		}
	}

	/**
	 * Import the data.
	 *
	 * @return array The result of the import.
	 * @since 1.0.0
	 */
	protected function import(): array {
		$parsed_data      = $this->parsed_data;

		global $wpdb;
		$table_name = $wpdb->base_prefix . 'zipcode_data';


		$result = array(
			'imported' => array(),
			'errors'   => array(),
			'updated'  => array(),
		);

		if ( ! empty( $parsed_data ) && is_array( $parsed_data ) ) {
			foreach ( $parsed_data as $data ) {
				$this->proccessed_rows++;

				$zipcode = isset( $data['zipcode'] ) && !empty( $data['zipcode'] ) ? $data['zipcode'] : '' ;
				$city = isset( $data['city'] ) && !empty( $data['city'] ) ? $data['city'] : '';
				$state = isset( $data['state'] ) && !empty( $data['state'] ) ? $data['state'] : '';
				$county = isset( $data['county'] ) && !empty( $data['county'] ) ? $data['county'] : '';
				$county = strtolower($county);
				// Check if the zipcode exists in the table
				$existing = $wpdb->get_var($wpdb->prepare("SELECT id FROM $table_name WHERE zipcode = %s", $zipcode)); // phpcs:ignore
		
				if ($existing) {
					// Update existing record if zipcode already exists
					$wpdb->update( // phpcs:ignore
						$table_name,
						array(
							'city'   => $city,
							'state'  => $state,
							'county' => $county,
						),
						array('zipcode' => $zipcode),
						array('%s', '%s', '%s'), // Data types for the columns
						array('%s')              // Data type for the WHERE clause
					);
					$result['updated'][] = '';
				} else {
					// Insert new record if zipcode does not exist
					$wpdb->insert( // phpcs:ignore
						$table_name,
						array(
							'zipcode' => $zipcode,
							'city'    => $city,
							'state'   => $state,
							'county'  => $county,
						),
						array('%s', '%s', '%s', '%s') // Data types for the columns
					);
					$result['imported'][] = '';
				}

				
			}
		}

		return $result;
	}
}

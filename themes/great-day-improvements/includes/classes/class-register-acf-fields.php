<?php
/**
 * ACF fields for the theme
 *
 * @package great-day-improvements
 */

namespace GREAT_DAY_IMPROVEMENTS\Includes;

use GREAT_DAY_IMPROVEMENTS\Includes\Traits\Singleton;

/**
 * Class for ACF fields for the theme.
 */
class Register_ACF_Fields {
	use Singleton;

	/**
	 * Construct method.
	 */
	protected function __construct() {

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
		add_action( 'acf/include_fields', array( $this, 'register_testimonial_acf_fields' ) );
		add_action( 'acf/init', array( $this, 'register_testimonial_acf_option_page' ) );

	}

	public function register_testimonial_acf_fields() {
		if ( function_exists( 'acf_add_local_field_group' ) ) {
			acf_add_local_field_group( array(
				'key'    => 'group_testimonial_fields',
				'title'  => 'Testimonial Fields',
				'fields' => array(
					array(
						'key'   => 'field_testimonial_title',
						'label' => 'Title',
						'name'  => 'testimonial_title',
						'type'  => 'text',
						'instructions' => 'Provide an optional title or headline for the testimonial.',
						'required'      => 0,
					),
					array(
						'key'   => 'field_customer_name',
						'label' => 'Customer Name',
						'name'  => 'customer_name',
						'type'  => 'text',
						'instructions' => 'Enter the customer’s name. This can be their first name, full name, or initials.',
						'required'      => 1,
					),
					array(
						'key'   => 'field_customer_photo',
						'label' => 'Customer Photo/Headshot',
						'name'  => 'customer_photo',
						'type'  => 'image',
						'instructions' => 'Upload an optional photo or headshot of the customer.',
						'required'      => 0,
						'return_format' => 'url',
						'preview_size'  => 'medium',
						'library'       => 'all',
					),
					array(
						'key'   => 'field_customer_location',
						'label' => 'Customer Location',
						'name'  => 'customer_location',
						'type'  => 'text',
						'instructions' => 'Enter the customer’s location, including the city and state/province.',
						'required'      => 1,
					),
					array(
						'key'   => 'field_customer_review_date',
						'label' => 'Customer Review Date',
						'name'  => 'customer_review_date',
						'type'  => 'date_picker',
						'instructions' => 'Select the date when the review was provided. The format is Month and Year.',
						'required'      => 1,
						'display_format' => 'F Y',
						'return_format'  => 'F Y',
					),
					array(
						'key'   => 'field_customer_testimonial',
						'label' => 'Customer Testimonial',
						'name'  => 'customer_testimonial',
						'type'  => 'textarea',
						'instructions' => 'Write the customer’s testimonial or review. Use their exact words for authenticity.',
						'required'      => 1,
						'rows'          => 5,
					),
					array(
						'key'   => 'field_customer_rating',
						'label' => 'Customer Rating',
						'name'  => 'customer_rating',
						'type'  => 'number',
						'instructions' => 'Enter a rating on a scale of 0 to 5. Half-star ratings are allowed.',
						'required'      => 0,
						'min'           => 0,
						'max'           => 5,
						'step'          => 0.5,
					),
					array(
						'key'   => 'field_attached_media',
						'label' => 'Attached or Associated Media',
						'name'  => 'attached_media',
						'type'  => 'gallery',
						'instructions' => 'Attach images or provide links to videos relevant to the testimonial.',
						'required'      => 0,
						'return_format' => 'array',
						'preview_size'  => 'medium',
						'library'       => 'all',
					),
				),
				'location' => array(
					array(
						array(
							'param'    => 'post_type',
							'operator' => '==',
							'value'    => 'testimonial',
						),
					),
				),
				'menu_order'            => 0,
				'position'              => 'normal',
				'style'                 => 'default',
				'label_placement'       => 'top',
				'instruction_placement' => 'label',
				'active'                => true,
				'description'           => 'Custom fields for the Testimonial post type.',
			) );

			acf_add_local_field_group(array(
				'key' => 'group_review_settings',
				'title' => __('Review API Settings', 'great-day-improvements'),
				'fields' => array(
					array(
						'key' => 'field_api_url',
						'label' => __('API URL', 'great-day-improvements'),
						'name' => 'api_url',
						'type' => 'text',
						'instructions' => __('Enter the API URL for fetching reviews.', 'great-day-improvements'),
						'required' => 1,
					),
					array(
						'key' => 'field_bearer_token',
						'label' => __('Bearer Token', 'great-day-improvements'),
						'name' => 'bearer_token',
						'type' => 'text',
						'instructions' => __('Enter the Bearer Token for authorization.', 'great-day-improvements'),
						'required' => 1,
					),
					array(
						'key' => 'field_minimum_rating',
						'label' => __('Minimum Rating', 'great-day-improvements'),
						'name' => 'minimum_rating',
						'type' => 'number',
						'instructions' => __('Enter the minimum rating value for reviews to be fetched. For example, enter 4 to fetch reviews with a rating of 4 and above.', 'great-day-improvements'),
						'required' => 0,
						'min' => 0.5,
						'max' => 5,
						'step' => 0.5,
						'default_value' => 4,
						'wrapper' => array(
							'class' => 'minimum-rating-number', 
							'id' => '',
							'width' => '',
						),
					),
					array(
						'key' => 'field_675ab1c42e75b',
						'label' => 'Select Company',
						'name' => 'select_company',
						'aria-label' => '',
						'type' => 'select',
						'instructions' => '',
						'required' => 0,
						'conditional_logic' => 0,
						'wrapper' => array(
							'width' => '',
							'class' => 'select-company',
							'id' => '',
						),
						'choices' => array(
						),
						'default_value' => array(
						),
						'return_format' => 'value',
						'multiple' => 1,
						'allow_null' => 0,
						'allow_in_bindings' => 0,
						'ui' => 1,
						'ajax' => 0,
						'placeholder' => '',
					),
					array(
						'key' => 'field_last_review_sync_time',
						'label' => __('The time of the last review sync.', 'great-day-improvements'),
						'name' => 'last_review_sync_time',
						'type' => 'text',
						'instructions' => '',
						'required' => 0,
						'wrapper' => array(
							'class' => 'review-readonly-field',
						),
					),
					array(
						'key' => 'field_fetch_reviews',
						'label' => __('Fetch Reviews', 'great-day-improvements'),
						'name' => 'fetch_reviews',
						'type' => 'message',
						'message' => '
							<div id="fetch-reviews-container">
								<button id="fetch-reviews-button" class="button button-primary">' . __('Fetch Reviews', 'great-day-improvements') . '</button>
								<div id="loader" style="display: none; margin-top: 10px; color: blue;"></div>
								<div id="message-display" style="margin-top: 10px; color: green;"></div>
								<div id="full-section-loader" style="display: none;">
									<div class="review-loader-overlay">
										<div class="review-loader"></div>
									</div>
								</div>
							</div>
						',
					)
					
				),
				'location' => array(
					array(
						array(
							'param' => 'options_page',
							'operator' => '==',
							'value' => 'testimonial-settings',
						),
					),
				),
			));

			acf_add_local_field_group( array(
				'key'    => 'group_feature_video_fields',
				'title'  => 'Featured Video Settings',
				'fields' => array(
					array(
						'key'   => 'field_feature_video',
						'label' => 'Featured Video',
						'name'  => 'featured_video',
						'type'  => 'file',
						'instructions' => 'Upload a video file to showcase as a featured video for this post. Supported formats include MP4, MOV, and AVI.',
						'required'      => 0,
						'return_format' => 'url',
						'library'       => 'all',
						'mime_types'    => 'mp4,mov,avi',
					),
				),
				'location' => array(
					array(
						array(
							'param'    => 'post_type',
							'operator' => '==',
							'value'    => 'guides',
						),
					),
					array(
						array(
							'param'    => 'post_type',
							'operator' => '==',
							'value'    => 'post',
						),
					),
					array(
						array(
							'param'    => 'post_type',
							'operator' => '==',
							'value'    => 'services',
						),
					),
					array(
						array(
							'param'    => 'post_type',
							'operator' => '==',
							'value'    => 'projects',
						),
					),
				),
				'menu_order' => 0,
				'position'   => 'normal',
				'style'      => 'default',
				'label_placement' => 'top',
				'instruction_placement' => 'label',
				'active'     => true,
				'description' => 'Settings for uploading a featured video associated with the selected post type.',
			));
		}
	}

	/**
	 * Registers an ACF options page for Testimonials Settings.
	 *
	 * This options page allows users to manage settings related to testimonials.
	 *
	 * @return void
	 */
	public function register_testimonial_acf_option_page() {
		// Define constants for better maintainability
		$page_title = __('Review Settings', 'great-day-improvements'); // Title displayed on the options page
		$menu_title = __('Settings', 'great-day-improvements'); // Title displayed in the menu
		$menu_slug = 'testimonial-settings';
	
		// Add the options page
		acf_add_options_page(array(
			'page_title' => $page_title,
			'menu_title' => $menu_title, 
			'menu_slug'  => $menu_slug,
			'parent_slug' => 'edit.php?post_type=testimonial',
			'position'   => '',
			'redirect'   => false,
		));
	}
	
}

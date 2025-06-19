<?php
/**
 * Register Service Locator ACF Fields
 *
 * @package    GDI_Service_Locator
 * @subpackage GDI_Service_Locator/public
 * @author     Multidots <info@multidots.com>
 */

namespace GDI_Service_Locator\Inc;

use GDI_Service_Locator\Inc\Traits\Singleton;

/**
 * Class for register service locator acf fields.
 */
class Register_Service_Locator_ACF_Fields {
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
		add_action( 'acf/include_fields', array( $this, 'register_service_locator_acf_fields' ) );

	}

	public function register_service_locator_acf_fields() {
		if ( function_exists( 'acf_add_local_field_group' ) ) {
			acf_add_local_field_group( array(
				'key' => 'group_673c6abe90027',
				'title' => 'Lobs Settings',
				'fields' => array(
					array(
						'key' => 'field_673c6c50baa69',
						'label' => 'Lob Specifier',
						'name' => 'lob_specifier',
						'aria-label' => '',
						'type' => 'text',
						'instructions' => 'This value will be used in the Service Locator functionality. Use a format like "/hi/window" or "/hi/door" to clearly represent the LOB.',
						'required' => 1,
						'conditional_logic' => 0,
						'wrapper' => array(
							'width' => '',
							'class' => '',
							'id' => '',
						),
						'default_value' => '',
						'maxlength' => '',
						'placeholder' => '',
						'prepend' => '',
						'append' => '',
					),
				),
				'location' => array(
					array(
						array(
							'param' => 'taxonomy',
							'operator' => '==',
							'value' => 'lob',
						),
					),
				),
				'menu_order' => 0,
				'position' => 'normal',
				'style' => 'default',
				'label_placement' => 'top',
				'instruction_placement' => 'label',
				'hide_on_screen' => '',
				'active' => true,
				'description' => '',
				'show_in_rest' => 0,
			) );
			acf_add_local_field_group( array(
				'key' => 'group_673c6abe91037',
				'title' => 'Service Type Settings',
				'fields' => array(
					array(
						'key' => 'field_673c6ac0335c3',
						'label' => 'Service Icon Image',
						'name' => 'service_icon',
						'type' => 'image',
						'instructions' => 'Upload an icon to display in the Service Type Selection Slider of the Service Locator. Recommended dimensions: 135x135 pixels for optimal appearance.',
						'required' => 0,
						'return_format' => 'array',
						'library' => 'all',
						'preview_size' => 'medium',
					),
					array(
						'key' => 'field_673c6ac0346c3',
						'label' => 'Service Banner Image',
						'name' => 'service_banner_image',
						'type' => 'image',
						'instructions' => 'Upload a banner image that will be used as the background image on the Service Locator Results page. Ensure the image is of high quality and full width to fit the banner layout.',
						'required' => 0,
						'return_format' => 'url',
						'library' => 'all',
						'preview_size' => 'medium',
					),
					array(
						'key' => 'field_67496d27814a0',
						'label' => 'Select Line of Business (LOB)',
						'name' => 'select_lobs',
						'type' => 'taxonomy',
						'instructions' => 'Select the Line of Business (LOB) to associate with this Service Type. This mapping will be used for organizational and functional purposes.',
						'required' => 1,
						'taxonomy' => 'lob',
						'add_term' => 0,
						'save_terms' => 1,
						'load_terms' => 1,
						'return_format' => 'id',
						'field_type' => 'select',
					),
					array(
						'key' => 'field_67496d27821a0',
						'label' => 'Include in Popular Service Carousel',
						'name' => 'popular_service_type',
						'type' => 'true_false',
						'instructions' => 'Mark this service type as popular to display it in the Service Locator carousel.',
						'default_value' => 0,
						'ui' => 1,
					),
					array(
						'key' => 'field_62696d27821a0',
						'label' => 'Order Number',
						'name' => 'order_number',
						'type' => 'number',
						'instructions' => 'Set the display order for this service type in the carousel. Lower numbers appear first.',
						'required' => 1,
						'conditional_logic' => array(
							array(
								array(
									'field' => 'field_67496d27821a0',
									'operator' => '==',
									'value' => '1',
								),
							),
						),
						'wrapper' => array(
							'width' => '',
							'class' => '',
							'id' => '',
						),
						'default_value' => '',
						'placeholder' => 'Enter order number',
						'step' => 1,
						'min'  => 1, 
					),
				),
				'location' => array(
					array(
						array(
							'param' => 'taxonomy',
							'operator' => '==',
							'value' => 'service-type',
						),
					),
				),
				'menu_order' => 0,
				'position' => 'normal',
				'style' => 'default',
				'label_placement' => 'top',
				'instruction_placement' => 'label',
				'active' => true,
			) );
			

			acf_add_local_field_group( array(
				'key' => 'group_67496a4d51eb8',
				'title' => 'Brand Association',
				'fields' => array(
					array(
						'key' => 'field_67496a4fc3d50',
						'label' => 'Associated Brands',
						'name' => 'associated_brands',
						'aria-label' => 'Associated Brands',
						'type' => 'post_object',
						'instructions' => 'Select one or more brands to associate with this content. The selected brands will be linked for display on the frontend.',
						'required' => 0,
						'conditional_logic' => 0,
						'wrapper' => array(
							'width' => '',
							'class' => '',
							'id' => '',
						),
						'post_type' => array(
							0 => 'brands',
						),
						'post_status' => '',
						'taxonomy' => '',
						'return_format' => 'id',
						'multiple' => 1,
						'allow_null' => 0,
						'allow_in_bindings' => 0,
						'bidirectional' => 0,
						'ui' => 1,
						'bidirectional_target' => array(),
					),
				),
				'location' => array(
					array(
						array(
							'param' => 'post_type',
							'operator' => '==',
							'value' => 'post',
						),
					),
					array(
						array(
							'param' => 'post_type',
							'operator' => '==',
							'value' => 'services',
						),
					),
					array(
						array(
							'param' => 'post_type',
							'operator' => '==',
							'value' => 'testimonial',
						),
					),
					array(
						array(
							'param' => 'post_type',
							'operator' => '==',
							'value' => 'projects',
						),
					),
					array(
						array(
							'param' => 'post_type',
							'operator' => '==',
							'value' => 'guides',
						),
					)
				),
				'menu_order' => 0,
				'position' => 'side',
				'style' => 'default',
				'label_placement' => 'top',
				'instruction_placement' => 'label',
				'hide_on_screen' => '',
				'active' => true,
				'description' => 'Manage brand associations for various content types.',
				'show_in_rest' => 0,
			) );
			
		}
	}

}

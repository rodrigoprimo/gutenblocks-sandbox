<?php
/**
 * Registers the gdi-service-locator/browse-locations block.
 *
 * @global array    $attrs   Block attributes passed to the render callback.
 * @global string   $content Block content from InnerBlocks passed to the render callback.
 * @global WP_Block $block   Block registration object.
 *
 * @package gdi-service-locator
 */

namespace GDI_Service_Locator\Blocks;

use GDI_Service_Locator\Inc\Block_Base;
use WP_Block;

/**
 * Browse_Locations class.
 */
class Browse_Locations extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'browse-locations';
	}

	/**
	 * Render block.
	 *
	 * @param array    $attributes   Block attributes.
	 * @param string   $content      Block content.
	 * @param WP_Block $block        Block object.
	 * @return string
	 */
	public function render_callback(
		// phpcs:disable VariableAnalysis.CodeAnalysis.VariableAnalysis.UnusedVariable
		array $attributes,
		string $content,
		WP_Block $block
		// phpcs:enable
	): string {

		$attributes = wp_parse_args(
			$attributes,
			array(
				'blockID'    	=> '',
				'heading'    	=> '',
				'desc'    		=> '',
				'showHeading' 	=> '',
				'showDesc' 		=> '',
				'bgColor' 		=> '',
				'headingColor' 	=> '',
				'descColor' 	=> '',
				'linkTextColor' => '',
				'layout' 		=> 'layout-1',
			)
		);

		$block_id    		= $attributes['blockID'];
		$heading     		= $attributes['heading'];
		$desc     			= $attributes['desc'];
		$show_heading  		= $attributes['showHeading'];
		$show_desc  		= $attributes['showDesc'];
		$bg_color 			= $attributes['bgColor'];
		$heading_color 		= $attributes['headingColor'];
		$desc_color 		= $attributes['descColor'];
		$layout    			= $attributes['layout'];

		$service_type_id = 'service_type_layout_one';
		$zip_code_id     = 'zip_code_layout_one';
		if( 'layout-2' === $layout ) {
			$service_type_id = 'service_type_layout_two';
			$zip_code_id     = 'zip_code_layout_two';
		}

		$bg_class = '';
		$styles = array();
		if($bg_color){
			$bg_class = 'has_bg_color';
			$styles['background-color'] = wp_kses_post( $bg_color );
		}

		$classes = 'browse-locations-section ' . $bg_class . ' ' . $layout;

		$block_attributes = array(
			'id'    => $block_id,
			'class' => esc_attr( $classes ),
			'style' => $this->get_style_string( $styles ),
		);

		$heading_styles = $this->get_style_string(
			array(
				'color' => wp_kses_post( $heading_color ),
			)
		);

		$desc_styles = $this->get_style_string(
			array(
				'color' => wp_kses_post( $desc_color ),
			)
		);

		ob_start();
		?>
		<div <?php echo wp_kses_post( get_block_wrapper_attributes( $block_attributes ) ); ?>>
			<div class="browse-locations-section-inner">
				<div class="container">
					<?php if ( $show_heading && $heading ) : ?>
						<h2 class="section-heading" style="<?php echo esc_attr( $heading_styles ); ?>"><?php echo wp_kses_post( $heading ); ?></h2>
					<?php endif; ?>
					<?php if ( $show_desc && $desc ) : ?>
						<p class="section-desc" style="<?php echo esc_attr( $desc_styles ); ?>"><?php echo wp_kses_post( $desc ); ?></p>
					<?php endif; ?>
					<div class="form-wrapper">
						<form class="service-locator-form" action="<?php echo esc_url( home_url( '/' ) ); ?>" method="post" autocomplete="off">
							<div class="fields-wrapper">
								<div class="field">
									<label for="<?php echo esc_attr( $service_type_id ); ?>" class="screen-reader-text">Service Type</label>
									<input
										type="text" 
										id="<?php echo esc_attr( $service_type_id ); ?>" 
										class="service-locator-service-type" 
										name="service_type" 
										service-type="" 
										placeholder="<?php esc_attr_e( 'Service Type', 'gdi-service-locator' ); ?>"
										value="" 
									>
								</div>
								<div class="field">
									<label for="<?php echo esc_attr( $zip_code_id ); ?>" class="screen-reader-text">Zip Code</label>
									<input
										type="text"
										name="zip_code"
										class="service-locator-zip-code"
										id="<?php echo esc_attr( $zip_code_id ); ?>"
										placeholder="<?php esc_attr_e( 'Enter Your Zip Code', 'gdi-service-locator' ); ?>"
										value=""
										required
									>
								</div>
								<button type="submit"><?php esc_html_e( 'Search', 'gdi-service-locator' ); ?></button>
								<input type="hidden" name="action" value="gdi_search_form_details">
								<div class="service-locator-error-message"></div>
							</div>
						</form>
					</div>
				</div>
			</div>
		</div>

		<?php
		$html = ob_get_clean();
		return $html;
	}
}

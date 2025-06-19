<?php
/**
 * Registers the great-day-improvements/hero-media-with-search block.
 *
 * @global array    $attrs   Block attributes passed to the render callback.
 * @global string   $content Block content from InnerBlocks passed to the render callback.
 * @global WP_Block $block   Block registration object.
 *
 * @package great-day-improvements
 */

namespace GREAT_DAY_IMPROVEMENTS\Blocks;

use GREAT_DAY_IMPROVEMENTS\Includes\Block_Base;
use WP_Block;

/**
 *  Class for the great-day-improvements/hero-media-with-search block.
 */
class Hero_Media_With_Search extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'hero-media-with-search';
		$this->setup_hooks();
	}

	/**
	 * To register action/filter.
	 *
	 * @return void
	 */
	protected function setup_hooks() {}

	/**
	 * Render block.
	 *
	 * @param array    $attributes   Block attributes.
	 * @param string   $content      Block content.
	 * @param WP_Block $block        Block object.
	 * @return string
	 */
	public function render_callback(
		array $attributes
	): string {

		$attributes = wp_parse_args(
			$attributes,
			array(
				'blockID'      		=> '',
				'sectionTitle' 		=> '',
				'sectionDesc'  		=> '',
				'showTitle'    		=> true,
				'showDesc'    		=> true,
				'showSearchField'   => true,
				'imageID'      		=> '',
				'imageURL'     		=> '',
				'imageAlt'     		=> '',
				'imageWidth'   		=> '',
				'imageHeight'  		=> '',
				'headingColor' 		=> '',
				'descColor'    		=> '',
				'bgColor'      		=> ''
			)
		);

		$block_id      = $attributes['blockID'];
		$section_title = $attributes['sectionTitle'];
		$section_desc  = $attributes['sectionDesc'];
		$show_title    = $attributes['showTitle'];
		$show_desc    = $attributes['showDesc'];
		$show_search_field    = $attributes['showSearchField'];
		$image_id      = $attributes['imageID'];
		$image_url     = $attributes['imageURL'];
		$image_alt     = $attributes['imageAlt'];
		$image_width   = $attributes['imageWidth'];
		$image_height  = $attributes['imageHeight'];
		$heading_color = $attributes['headingColor'];
		$desc_color    = $attributes['descColor'];
		$bg_color      = $attributes['bgColor'];

		$bg_styles = $this->get_style_string(
			array(
				'background-color' => sanitize_hex_color( $bg_color ),
			)
		);

		$search_field_class = '';
		if($show_search_field){
			$search_field_class = ' show-search-fields';
		}

		$classes = 'hero-media-with-search' . $search_field_class ;

		$block_attributes = array(
			'id'    => $block_id,
			'class' => esc_attr( $classes )
		);

		$heading_styles = $this->get_style_string(
			array(
				'color' => sanitize_hex_color( $heading_color ),
			)
		);

		$desc_styles = $this->get_style_string(
			array(
				'color' => sanitize_hex_color( $desc_color ),
			)
		);

		ob_start();
		?>
		<div <?php echo wp_kses_post( get_block_wrapper_attributes( $block_attributes ) ); ?>>
			<div class="container">
				<div class="hero-media-with-search-wrapper" style="<?php echo esc_attr( $bg_styles ); ?>">
					<div class="left-part" style="<?php echo esc_attr( $bg_styles ); ?>">
						<?php if ( $show_title && ! empty( $section_title ) ) : ?>
							<h1 class="section-heading" style="<?php echo esc_attr( $heading_styles ); ?>"><?php echo wp_kses_post( $section_title ); ?></h1>
						<?php endif; ?>
						<?php if ( $show_desc && ! empty( $section_desc ) ) : ?>
						<p class="short-desc" style="<?php echo esc_attr( $desc_styles ); ?>"><?php echo wp_kses_post( $section_desc ); ?></p>
						<?php endif; ?>
						<?php if ( $show_search_field ) : ?>
						<div class="search-form-wrap">
							<form class="search-form" action="<?php echo esc_url( home_url( '/' ) ); ?>" method="GET">
								<div class="fields-wrap">
									<?php 
									$popular_service_types = $this->get_popular_service_type_terms();
									if ( ! empty( $popular_service_types ) ) : ?>
									<div class="field f-category">
										<label for="category" class="screen-reader-text">Category</label>
										<select name="category" id="category">
											<option value=""><?php esc_html_e( 'Select Category', 'great-day-improvements' ); ?></option>
											<?php foreach ( $popular_service_types as  $popular_service_type ) : 
												$service_type_name = isset( $popular_service_type->name ) && !empty( $popular_service_type->name ) ? $popular_service_type->name : '';
												$service_type_slug = isset( $popular_service_type->slug ) && !empty( $popular_service_type->slug ) ? $popular_service_type->slug : '';
												
												if ( ! empty( $service_type_name ) && ! empty( $service_type_slug ) ) : ?>
													<option value="<?php echo esc_attr( $service_type_slug ); ?>"><?php echo esc_html( $service_type_name ); ?></option>
												<?php endif; ?>
											<?php endforeach; ?>
										</select>
									</div>
									<?php endif; ?>
									<div class="field f-search">
										<label for="banner-search-input" class="screen-reader-text">Search</label>
										<input type="text" id="banner-search-input" name="s" class="search-form-search" placeholder="Search" value="">
									</div>
									<button type="submit">Search</button>
								</div>
							</form>
							<div id="error-message" class="error-message"></div> <!-- Error message container -->
						</div>
						<?php endif; ?>
					</div>
					<div class="right-part">
						<div class="img-wrap">
							<?php if ( ! empty( $image_url ) ) : ?>
								<img loading="lazy" width="<?php echo esc_attr( $image_width ); ?>" height="<?php echo esc_attr( $image_height ); ?>" src="<?php echo esc_url( $image_url ); ?>" alt="<?php echo $image_alt ? esc_attr( $image_alt ) : 'Thumbnail'; ?>" />
							<?php endif; ?>
						</div>
					</div>
				</div>
			</div>
		</div>

		<?php
		$html = ob_get_clean();
		return $html;
	}

}

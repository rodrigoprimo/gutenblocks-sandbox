<?php
/**
 * Registers the gdi-service-locator/hero-banner block.
 *
 * @global array    $attrs   Block attributes passed to the render callback.
 * @global string   $content Block content from InnerBlocks passed to the render callback.
 * @global WP_Block $block   Block registration object.
 *
 * @package gdi-service-locator
 */

namespace GDI_Service_Locator\Blocks;

use GDI_Service_Locator\Inc\Block_Base;
use GDI_Service_Locator\Inc\Front;
use WP_Block;

/**
 * Hero_Banner class.
 */
class Hero_Banner extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'hero-banner';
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
				'sectionTitle' => '',
				'sectionDesc'  => '',
				'showTitle'    => true,
				'showDesc'     => true,
				'showOverlay'  => true,
				'enableFullBlackOverlay'  => false,
				'showServiceLocator'  => true,
				'showCategories'  => true,
				'imageID'      => '',
				'imageURL'     => '',
				'imageAlt'     => '',
				'imageWidth'   => '',
				'imageHeight'  => '',
				'headingColor' => '',
				'descColor'    => '',
				'contentAlignment' => 'gdi-align-left'
			)
		);

		global $post;

		// Check if the current post is of type 'projects' or 'news'
		if ( isset( $post ) && ($post->post_type === 'projects' || $post->post_type === 'news' ) ) {
			$attributes['sectionTitle'] = get_the_title( $post->ID );

			// Get the thumbnail ID
			$image_id = get_post_thumbnail_id( $post->ID );

			// Check if a featured image is set
			if ( $image_id ) {
				$attributes['imageID'] = $image_id;
				$attributes['imageURL'] = wp_get_attachment_url( $image_id );
				$attributes['imageAlt'] = get_post_meta( $image_id, '_wp_attachment_image_alt', true );
			}
		}

		$section_title = $attributes['sectionTitle'];
		$section_desc  = $attributes['sectionDesc'];
		$show_title    = $attributes['showTitle'];
		$show_desc     = $attributes['showDesc'];
		$show_overlay  = $attributes['showOverlay'];
		$black_overlay  = $attributes['enableFullBlackOverlay'];
		$show_bottom_border  = $attributes['showBottomBorder'];
		$show_service_locator  = $attributes['showServiceLocator'];
		$show_categories  = $attributes['showCategories'];
		$image_id      = $attributes['imageID'];
		$image_url     = $attributes['imageURL'];
		$heading_color = $attributes['headingColor'];
		$desc_color    = $attributes['descColor'];
		$border_color    = $attributes['borderColor'];
		$content_alignment = $attributes["contentAlignment"];


		$overlay_class = '';
		$black_overlay_class = '';
		if($show_overlay){
			$overlay_class = ' show-overlay';
			if($black_overlay){
				$black_overlay_class = ' black-overlay';
			}
		}

		$border_class = '';
		if($show_bottom_border){
			$border_class = ' show-bottom-border';
		}

		$service_locator_class = '';
		if($show_service_locator){
			$service_locator_class = ' show-service-locator';
		}

		$categories_class = '';
		if($show_categories){
			$categories_class = ' show-categories';
		}

		$classes = 'hero-banner-section ' . $content_alignment . $overlay_class . $black_overlay_class . $border_class . $service_locator_class . $categories_class;

		$block_attributes = array(
			'class' => esc_attr( $classes ),
			'style' => $this->get_style_string(
				array(
					'background-image' => 'url(' . esc_url( $image_url ) . ')',
					'border-color' => sanitize_hex_color($border_color),
				)
			),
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
				<div class="hero-banner-inner">
					<?php if ( $show_title && ! empty( $section_title ) ) : ?>
						<h1 class="section-heading" style="<?php echo esc_attr( $heading_styles ); ?>"><?php echo wp_kses_post( $section_title ); ?></h1>
					<?php endif; ?>
					<?php if ( $show_desc && ! empty( $section_desc ) ) : ?>
						<p class="section-desc" style="<?php echo esc_attr( $desc_styles ); ?>"><?php echo wp_kses_post( $section_desc ); ?></p>
					<?php endif; ?>
					<?php if ( $show_service_locator ) : ?>
						<div class="service-locator-wrap">
						<form class="service-locator-form" action="/" method="post" autocomplete="off">
							<div class="fields-wrap">
								<div class="field f-service_type">
									<label for="service_type" class="screen-reader-text">Service Type</label>
									<input 
										type="text" 
										id="service_type" 
										class="service-locator-service-type" 
										name="service_type" 
										service-type="" 
										placeholder="<?php esc_attr_e( 'Service Type', 'gdi-service-locator' ); ?>"
										value="" 
									>
								</div>
								<div class="field f-zip_code">
									<label for="zip_code" class="screen-reader-text">Zip Code</label>
									<input 
										type="text" 
										name="zip_code" 
										class="service-locator-zip-code" 
										id="zip_code" 
										placeholder="Zip Code" 
										value="" 
										required
									>
								</div>
								<button type="submit">Search</button>
							</div>
							<input type="hidden" name="action" value="gdi_search_form_details">
							<div class="service-locator-error-message"></div>
						</form>
						</div>
						<?php if ( $show_categories ) : 
							$front = Front::get_instance();
							$terms = $front->get_cached_service_type_terms(true);
							?>
							<div class="categories-list">
								<?php if ( ! empty( $terms ) && is_array( $terms ) ) : ?>
									<?php foreach ( $terms as $term ) : 
										// Get the ACF field values (image and specifier) for the current term.
										$service_icon_array = get_field( 'service_icon', $term );
										$service_icon_url   = isset( $service_icon_array['url'] ) && ! empty( $service_icon_array['url'] ) ? $service_icon_array['url'] : GDI_SERVICE_LOCATOR_URL . 'assets/library/images/placeholder_135x135.svg';
										$service_icon_alt   = isset( $service_icon_array['alt'] ) && ! empty( $service_icon_array['alt'] ) ? $service_icon_array['alt'] : $term->name;
										$service_type_slug 	= isset( $term->slug ) ? $term->slug : '';
										$service_type_name 	= isset( $term->name ) ? $term->name : '';
									?>
										<div class="category">
											<div class="image-title" data-service-type-name="<?php echo esc_attr( $service_type_name ); ?>" data-service-type="<?php echo esc_attr( $service_type_slug ); ?>">
												<div class="img-wrap">
													<img 
														src="<?php echo esc_url( $service_icon_url ); ?>" 
														alt="<?php echo esc_attr( $service_icon_alt ); ?>" 
														width="135" 
														height="135" 
														loading="lazy" 
													/>
												</div>
												<p><?php echo esc_html( $term->name ); ?></p>
											</div>
										</div>
									<?php endforeach; ?>
								<?php else : ?>
									<p><?php esc_html_e( 'No categories found.', 'great-day-improvements' ); ?></p>
								<?php endif; ?>
							</div>
						<?php endif; ?>
					<?php endif; ?>
				</div>
			</div>
		</div>
		<?php
		$html = ob_get_clean();
		return $html;
	}
}

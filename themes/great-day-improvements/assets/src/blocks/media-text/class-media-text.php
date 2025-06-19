<?php
/**
 * Registers the great-day-improvements/media-text block.
 *
 * @global array    $attrs   Block attributes passed to the render callback.
 * @global string   $content Block content from InnerBlocks passed to the render callback.
 * @global WP_Block $block   Block registration object.
 *
 * @package great-day-improvements
 */

namespace GREAT_DAY_IMPROVEMENTS\Blocks;

use GREAT_DAY_IMPROVEMENTS\Includes\Block_Base;

/**
 * Media_Text class.
 */
class Media_Text extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'media-text';
	}


	/**
	 * Render block.
	 *
	 * @param array $attributes   Block attributes.
	 * @return string
	 */
	public function render_callback(
		array $attributes
	): string {

		$attributes = wp_parse_args(
			$attributes,
			array(
				'blockID'      => '',
				'layout'       => '',
				'sectionTitle' => '',
				'sectionDesc'  => '',
				'showTitle'    => true,
				'imageID'      => '',
				'imageURL'     => '',
				'imageAlt'     => '',
				'imageWidth'   => '',
				'imageHeight'  => '',
				'headingColor' => '',
				'descColor'    => '',
				'bgColor'      => '',
				'shapeColor'   => '',
				'htmlAnchor'   => ''
			)
		);

		$block_id      = $attributes['blockID'];
		$layout        = $attributes['layout'];
		$section_title = $attributes['sectionTitle'];
		$section_desc  = $attributes['sectionDesc'];
		$show_title    = $attributes['showTitle'];
		$image_id      = $attributes['imageID'];
		$image_url     = $attributes['imageURL'];
		$image_alt     = $attributes['imageAlt'];
		$image_width   = $attributes['imageWidth'];
		$image_height  = $attributes['imageHeight'];
		$heading_color = $attributes['headingColor'];
		$desc_color    = $attributes['descColor'];
		$bg_color      = $attributes['bgColor'];
		$shape_color   = $attributes['shapeColor'];
		$html_anchor   = isset( $attributes['htmlAnchor'] ) ? $attributes['htmlAnchor'] : '';

		$bg_class = '';

		if ( $layout === 'layout5' ) {
			$styles['background-color'] =  wp_kses_post( $bg_color ) ?: 'var(--wp--preset--color--secondary)';
			$bg_class = 'has_bg_color ';
		} elseif ( '' !== $bg_color ) {
			$styles['background-color'] = $bg_color;
			$bg_class = 'has_bg_color ';
		}


		$styles['--shape-color'] = $shape_color ? $shape_color : 'var(--wp--preset--color--primary)';

		$classes = 'media-text-section ' . $layout . ' ' . $bg_class;

		$block_attributes = array(
			'id' 	=> $html_anchor,
			'class' => esc_attr( $classes ),
			'style' => $this->get_style_string( $styles ),
		);


		if ( $layout === 'layout5' ) {
			$heading_color = isset($heading_color) && !empty($heading_color) 
				? $heading_color
				: 'var(--wp--preset--color--white)';
		} elseif ( isset($heading_color) && !empty($heading_color) ) {
			$heading_color = $heading_color;
		} else {
			$heading_color = null;
		}

		$heading_styles = $heading_color ? 'color: ' . $heading_color . ';' : '';

		if ( $layout === 'layout5' ) {
			$desc_color = isset($desc_color) && !empty($desc_color) 
				? $desc_color
				: 'var(--wp--preset--color--white)';
		} elseif ( isset($desc_color) && !empty($desc_color) ) {
			$desc_color = $desc_color;
		} else {
			$desc_color = null;
		}

		$desc_styles = $desc_color ? 'color: ' . $desc_color . ';' : '';

		ob_start();
		?>
		<div <?php echo wp_kses_post( get_block_wrapper_attributes( $block_attributes ) ); ?>>
			<div class="container">
				<div class="media-text-inner">
					<div class="left-part">
						<?php if ( ! empty( $image_url ) ) : ?>
							<img loading="lazy" width="<?php echo esc_attr( $image_width ); ?>" height="<?php echo esc_attr( $image_height ); ?>" src="<?php echo esc_url( $image_url ); ?>" alt="<?php echo $image_alt ? esc_attr( $image_alt ) : 'Thumbnail'; ?>" />
						<?php endif; ?>
					</div>
					<div class="right-part">
						<?php if ( $show_title && ! empty( $section_title ) ) : ?>
							<h2 class="section-heading" style="<?php echo esc_attr( $heading_styles ); ?>"><?php echo wp_kses_post( $section_title ); ?></h2>
						<?php endif; ?>
						<p class="section-desc" style="<?php echo esc_attr( $desc_styles ); ?>"><?php echo wp_kses_post( $section_desc ); ?></p>
					</div>
				</div>
			</div>
		</div>

		<?php
		$html = ob_get_clean();
		return $html;
	}
}

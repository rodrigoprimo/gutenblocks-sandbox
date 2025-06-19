<?php
/**
 * Registers the great-day-improvements/why-choose-us block.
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
 * Why_Choose_Us class.
 */
class Why_Choose_Us extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'why-choose-us';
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
				'listItems'    => array(),
				'sectionTitle' => '',
				'showTitle'    => true,
				'imageID'            => '',
				'imageURL'           => '',
				'imageAlt'           => '',
				'imageWidth'         => '',
				'imageHeight'        => '',
				'bgColor'      => '',
				'headingColor' => '',
				'titleColor'   => '',
				'descColor'    => '',
				'htmlAnchor'   		  => '',
			)
		);
		
		$list_items    = $attributes['listItems'];
		$section_title = $attributes['sectionTitle'];
		$show_title    = $attributes['showTitle'];
		$image_id      = $attributes['imageID'];
		$image_url     = $attributes['imageURL'];
		$image_alt     = $attributes['imageAlt'];
		$image_width   = $attributes['imageWidth'];
		$image_height  = $attributes['imageHeight'];
		$bg_color      = $attributes['bgColor'];
		$heading_color = $attributes['headingColor'];
		$title_color   = $attributes['titleColor'];
		$desc_color    = $attributes['descColor'];
		$html_anchor        	= isset( $attributes['htmlAnchor'] ) ? $attributes['htmlAnchor'] : '';

		$styles['--why-chose-bg-color'] = $bg_color ? $bg_color : 'var(--wp--preset--color--lightgray)';

		$classes = 'why-choose-us-section has_bg_color';

		$block_attributes = array(
			'class' => esc_attr( $classes ),
			'id' 	=> $html_anchor,
			'style' => $this->get_style_string( $styles ),
		);

		$heading_styles = $this->get_style_string(
			array(
				'color' => sanitize_hex_color( $heading_color ),
			)
		);

		$title_styles = $this->get_style_string(
			array(
				'color' => sanitize_hex_color( $title_color ),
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
			<div class="why-choose-us-inner">
				<div class="container">
					<div class="left-part">
						<?php if ( $show_title && ! empty( $section_title ) ) : ?>
							<h2 class="section-heading" style="<?php echo esc_attr( $heading_styles ); ?>"><?php echo wp_kses_post( $section_title ); ?></h2>
						<?php endif; ?>
						<div class="items">
							<?php if ( count( $list_items ) > 0 ) : ?>
								<?php foreach ( $list_items as $index => $data ) : ?>
									<div class="item">
										<?php if ( $data['title'] ) : ?>
											<h3 class="item-title" style="<?php echo esc_attr( $title_styles ); ?>"><?php echo wp_kses_post( $data['title'] ); ?></h3>
										<?php endif; ?>
										<?php if ( $data['description'] ) : ?>
											<p class="item-desc" style="<?php echo esc_attr( $desc_styles ); ?>"><?php echo wp_kses_post( $data['description'] ); ?></p>
										<?php endif; ?>
									</div>
								<?php endforeach; ?>
							<?php endif; ?>
						</div>
					</div>
					<div class="right-part"></div>
				</div>
				<?php if ( ! empty( $image_url ) ) : ?>
					<div class="img-wrap">
						<img loading="lazy" width="<?php echo esc_attr( $image_width ); ?>" height="<?php echo esc_attr( $image_height ); ?>" src="<?php echo esc_url( $image_url ); ?>" alt="<?php echo $image_alt ? esc_attr( $image_alt ) : 'Thumbnail'; ?>" />
					</div>
				<?php endif; ?>
				<?php if ( $show_title && ! empty( $section_title ) ) : ?>
					<h2 class="section-heading hide-desktop" style="<?php echo esc_attr( $heading_styles ); ?>"><?php echo wp_kses_post( $section_title ); ?></h2>
				<?php endif; ?>
			</div>
		</div>

		<?php
		$html = ob_get_clean();
		return $html;
	}
}

<?php
/**
 * Registers the great-day-improvements/team block.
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
 * Team class.
 */
class Team extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'team';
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
				'blockID'    => '',
				'heading'    => '',
				'subHeading' => '',
				'listItems'  => array(),
				'showHeading' => '',
				'showSubHeading' => '',
				'showDesc' => '',
				'bgColor' => '',
				'headingColor' => '',
				'subHeadingColor' => '',
				'nameColor'    => '',
				'descColor'    => '',
				'htmlAnchor' => '',
				'iconColor' => '',
			)
		);

		$block_id    = $attributes['blockID'];
		$heading     = $attributes['heading'];
		$sub_heading     = $attributes['subHeading'];
		$list_items  = $attributes['listItems'];
		$show_heading  = $attributes['showHeading'];
		$show_sub_heading  = $attributes['showSubHeading'];
		$show_desc  = $attributes['showDesc'];
		$bg_color = $attributes['bgColor'];
		$heading_color = $attributes['headingColor'];
		$sub_heading_color = $attributes['subHeadingColor'];
		$name_color    = $attributes['nameColor'];
		$desc_color    = $attributes['descColor'];
		$html_anchor = isset( $attributes['htmlAnchor'] ) ? $attributes['htmlAnchor'] : '';
		$icons_color     = isset( $attributes['iconColor'] ) && ! empty( $attributes['iconColor'] ) ? $attributes['iconColor'] : '';

		$bg_class = '';
		$styles = array();
		if($bg_color){
			$bg_class = 'has_bg_color';
			$styles['background-color'] = wp_kses_post( $bg_color );
		}
		$styles['--team-slider-icons-color'] = $icons_color ? $icons_color : 'var(--wp--preset--color--white)';
		

		$classes = 'team-section ' . $bg_class;

		$block_attributes = array(
			'id' 	=> $html_anchor,
			'class' => esc_attr( $classes ),
			'style' => $this->get_style_string( $styles ),
		);

		$heading_styles = $this->get_style_string(
			array(
				'color' => sanitize_hex_color( $heading_color ),
			)
		);

		$sub_heading_styles = $this->get_style_string(
			array(
				'color' => sanitize_hex_color( $sub_heading_color ),
			)
		);

		$name_styles = $this->get_style_string(
			array(
				'color' => sanitize_hex_color( $name_color ),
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
			<div class="team-section-inner">
				<div class="container">
					<?php if ( $show_heading && $heading ) : ?>
						<h2 class="section-heading" style="<?php echo esc_attr( $heading_styles ); ?>"><?php echo wp_kses_post( $heading ); ?></h2>
					<?php endif; ?>
					<?php if ( $show_sub_heading && $sub_heading ) : ?>
						<p class="section-sub-heading" style="<?php echo esc_attr( $sub_heading_styles ); ?>"><?php echo wp_kses_post( $sub_heading ); ?></p>
					<?php endif; ?>
					<div class="items">
						<?php if ( count( $list_items ) > 0 ) : ?>
							<?php foreach ( $list_items as $index => $data ) : ?>
								<div class="item">
									<?php if ( $data['mediaURL'] ) : ?>
										<div class="item-image">
											<img loading="lazy" width="<?php echo esc_attr( $data['mediaWidth'] ); ?>" height="<?php echo esc_attr( $data['mediaHeight'] ); ?>" src="<?php echo esc_url( $data['mediaURL'] ); ?>" alt="<?php echo esc_attr( $data['mediaAlt'] ); ?>" />
										</div>
									<?php endif; ?>
									<div class="item-content">
										<?php if ( $data['tname'] ) : ?>
											<h3 style="<?php echo esc_attr( $name_styles ); ?>"><?php echo wp_kses_post( $data['tname'] ); ?></h3>
										<?php endif; ?>
										<?php if ( $show_desc && $data['description'] ) : ?>
											<p class="designation" style="<?php echo esc_attr( $desc_styles ); ?>"><?php echo wp_kses_post( $data['description'] ); ?></p>
										<?php endif; ?>
									</div>
								</div>
							<?php endforeach; ?>
						<?php endif; ?>
					</div>
				</div>
			</div>
		</div>

		<?php
		$html = ob_get_clean();
		return $html;
	}
}

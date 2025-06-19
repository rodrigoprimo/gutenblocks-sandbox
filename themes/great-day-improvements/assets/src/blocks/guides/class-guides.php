<?php
/**
 * Registers the great-day-improvements/guides block.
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
 * Guides class.
 */
class Guides extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'guides';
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
				'listItems'  => array(),
				'showHeading' => '',
				'showDesc' => '',
				'showNumbers' => '',
				'bgColor' => '',
				'headingColor' => '',
				'descColor'    => '',
				'separatorColor'    => '',
				'numberColor'    => '',
				'numberBgColor'    => '',
			)
		);

		$block_id    = $attributes['blockID'];
		$heading     = $attributes['heading'];
		$list_items  = $attributes['listItems'];
		$show_heading  = $attributes['showHeading'];
		$show_numbers  = $attributes['showNumbers'];
		$show_desc  = $attributes['showDesc'];
		$bg_color = $attributes['bgColor'];
		$heading_color = $attributes['headingColor'];
		$desc_color    = $attributes['descColor'];
		$separator_color    = $attributes['separatorColor'];
		$number_color    = $attributes['numberColor'];
		$number_bg_color    = $attributes['numberBgColor'];


		$show_numbers_class = '';
		if(!$show_numbers){
			$show_numbers_class = ' hide-numbers';
		}

		$bg_class = '';
		$styles = array();
		if($bg_color){
			$bg_class = 'has_bg_color';
			$styles['background-color'] = wp_kses_post( $bg_color );
		}

		$styles['--heading-separator-color'] = $separator_color ? $separator_color : 'var(--wp--preset--color--primary)';
		$styles['--number-color'] = $number_color ? $number_color : 'var(--wp--preset--color--white)';
		$styles['--number-bg-color'] = $number_bg_color ? $number_bg_color : 'var(--wp--preset--color--primary)';
		

		$classes = 'guides-section ' . $bg_class . $show_numbers_class;

		$block_attributes = array(
			'class' => esc_attr( $classes ),
			'style' => $this->get_style_string( $styles ),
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

		$placeholder_img = GREAT_DAY_IMPROVEMENTS_SRC_IMG_URI . '/placeholder.png';

		ob_start();
		?>
		<div <?php echo wp_kses_post( get_block_wrapper_attributes( $block_attributes ) ); ?>>
			<div class="guides-section-inner">
				<div class="container">
					<?php if ( $show_heading && $heading ) : ?>
						<h2 class="section-heading" style="<?php echo esc_attr( $heading_styles ); ?>"><?php echo wp_kses_post( $heading ); ?></h2>
					<?php endif; ?>
					<div class="items">
						<?php if ( count( $list_items ) > 0 ) : ?>
							<?php foreach ( $list_items as $index => $data ) : ?>
								<div class="item">
									<div class="item-image">
										<?php if ( $data['mediaURL'] ) { ?>
											<img loading="lazy" width="<?php echo esc_attr( $data['mediaWidth'] ); ?>" height="<?php echo esc_attr( $data['mediaHeight'] ); ?>" src="<?php echo esc_url( $data['mediaURL'] ); ?>" alt="<?php echo esc_attr( $data['mediaAlt'] ); ?>" />
										<?php }else{ ?>
											<img src="<?php echo esc_url( $placeholder_img ); ?>" alt="Placeholder Image" />
										<?php } ?>
									</div>
									<?php if ( $show_desc || $show_numbers ) : ?>
										<div class="item-content">
											<?php if ( $show_desc && $data['description'] ) : ?>
												<p style="<?php echo esc_attr( $desc_styles ); ?>"><?php echo wp_kses_post( $data['description'] ); ?></p>
											<?php endif; ?>
										</div>
									<?php endif; ?>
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

<?php
/**
 * Registers the great-day-improvements/service-grid block.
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
 *  Class for the great-day-improvements/service-grid block.
 */
class Service_Grid extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'service-grid';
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
		// phpcs:disable VariableAnalysis.CodeAnalysis.VariableAnalysis.UnusedVariable
		array $attributes,
		string $content,
		WP_Block $block
		// phpcs:enable
	): string {
		$attributes = wp_parse_args(
			$attributes,
			array(
				'enableTitleArrow'  => true,
				'columns'           => 2,
				'heading'           => '',
				'cards'             => array(),
				'bgcolor'           => '',
				'showHeading'       => true,
				'headingAlign'      => 'center',
				'htmlAnchor'   		  => '',
			)
		);
		$enable_titleArrow  = $attributes['enableTitleArrow'];
		$columns            = $attributes['columns'];
		$heading            = $attributes['heading'];
		$cards              = $attributes['cards'];
		$bg_color           = $attributes['bgColor'];
		$heading_color      = $attributes['headingColor'];
		$title_color        = $attributes['titleColor'];
		$description_color  = $attributes['descriptionColor'];
		$show_heading       = $attributes['showHeading'];
		$heading_align      = $attributes['headingAlign'];
		$html_anchor        = isset( $attributes['htmlAnchor'] ) ? $attributes['htmlAnchor'] : '';

		$html = '';

		//Styles.
		$block_style = array();
		$heading_styles = '';
		$title_styles = '';
		$desc_styles = '';
		$bg_class = '';

		if ( '' !== $bg_color ) {
			$block_style['background-color'] = $bg_color;
			$bg_class = 'has_bg_color ';
		}

		if ( '' !== $heading_color || '' !== $heading_align ) {
			$heading_styles = $this->get_style_string(
				array(
					'color' => sanitize_hex_color( $heading_color ),
					'text-align' => $heading_align
				)
			);
		}

		if ( '' !== $title_color ) {
			$title_styles = $this->get_style_string(
				array(
					'color' => sanitize_hex_color( $title_color ),
				)
			);
		}

		if ( '' !== $description_color ) {
			$desc_styles = $this->get_style_string(
				array(
					'color' => sanitize_hex_color( $description_color ),
				)
			);
		}

		// service-grid Grid main classes.
		$grid_main_class = array(
			'service-grid__inner',
			$columns ? 'has-' . $columns . '-columns' : '',
		);

		// Element Attributes.
		$grid_attr = array(
			'class' => $this->get_classes( $grid_main_class ),
		);

		$classes = 'service-grid-wrapper ' . $bg_class;

		$wrapper_attributes = get_block_wrapper_attributes(
			array(
				'class' => $classes,
				'id' 	=> $html_anchor,
				'style' => $this->get_style_object( $block_style ),
			)
		);
		

		if ( is_array( $cards ) && count( $cards ) > 0 ) {

			ob_start();
			?>
			<div <?php echo wp_kses_post( $wrapper_attributes ); ?>>
				<div class="container">
					<?php if ( $heading && $show_heading ) : ?>
						<div class="service-grid__detail-wrapper">
							<?php if ( $heading ) : ?>
								<h2 style="<?php echo esc_attr( $heading_styles ); ?>"><?php echo wp_kses_post( $heading ); ?></h2>
							<?php endif; ?>
						</div>
					<?php endif; ?>
					<div <?php echo wp_kses_post( $this->get_html_attributes( $grid_attr ) ); ?> >
						<?php
						foreach ( $cards as $card ) {
							$image    = $card['image'];
							$image_id = ( isset( $image['id'] ) && '' !== $image['id'] ) ? $image['id'] : '';
							?>
							<div class="service-grid__item">
								<?php
								if ( '' !== $image_id && is_int( $image_id ) ) {
									?>
									<div class="service-grid__image">
										<?php
										$image_html = wp_get_attachment_image(
											$image_id,
											'full',
											false,
											array(
												'decoding' => 'async',
											)
										);
										echo wp_kses_post( $image_html );
										?>
									</div>
									<?php
								}
								?>
								<div class="service-grid__content-box">
									<div class="service-grid__content-box-title">
										<?php
											if ( ! empty( $card['title'] ) ) {
												$title_class = $enable_titleArrow ? 'service-grid__content-box__heading arrow-icon' : 'service-grid__content-box__heading';
												?>
													<h3 class="<?php echo esc_attr( $title_class ); ?>" style="<?php echo esc_attr( $title_styles ); ?>"><?php echo wp_kses_post( $card['title'] ); ?></h3>
												<?php
											}
											?>
									
									</div>
									<?php 
									if ( ! empty( $card['description'] ) ) {
										?>
											<p style="<?php echo esc_attr( $desc_styles ); ?>"><?php echo wp_kses_post( $card['description'] ); ?></p>
										<?php
									}
									?>
									
								</div>
							</div>
							<?php
						}
						?>
					</div>
				</div>
			</div>
			<?php
			$html = ob_get_clean();
		}

		return $html;
	}
}

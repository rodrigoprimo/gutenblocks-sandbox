<?php

/**
 * Registers the great-day-improvements/history-timeline block.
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
 *  Class for the great-day-improvements/history-timeline block.
 */
class History_Timeline extends Block_Base
{

	/**
	 * Constructor.
	 */
	public function __construct()
	{
		$this->_block = 'history-timeline';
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
				'blockID'      => '',
				'heading'      => '',
				'showHeading'  => '',
				'headingColor' => '',
				'boxBgColor'   => '',
				'yearCard'     => '',
				'descColor'     => '',
				'titleColor'     => '',
				'titleActiveColor'     => '',
				'bulletsColor'     => '',
				'bulletsActiveColor'     => '',
				'htmlAnchor'   	 => '',
				'iconColor' => ''
			)
		);

		$block_id    = $attributes['blockID'];
		$heading     = $attributes['heading'];
		$show_heading  = $attributes['showHeading'];
		$heading_color = $attributes['headingColor'];
		$box_backgroundColor    = $attributes['boxBgColor'];
		$year_card =  $attributes['yearCard'];
		$desc_color =  $attributes['descColor'];
		$title_color =  $attributes['titleColor'];
		$title_active_color =  $attributes['titleActiveColor'];
		$bullets_color =  $attributes['bulletsColor'];
		$bullets_active_color =  $attributes['bulletsActiveColor'];
		$html_anchor   = isset( $attributes['htmlAnchor'] ) ? $attributes['htmlAnchor'] : '';
		$icons_color     = isset( $attributes['iconColor'] ) && ! empty( $attributes['iconColor'] ) ? $attributes['iconColor'] : '';

		$bg_class = '';
		$styles = array();
		if($box_backgroundColor){
			$bg_class = 'has_bg_color';
			$styles['background-color'] = wp_kses_post( $box_backgroundColor );
		}

		$styles['--timeline-title-active-color'] = $title_active_color ? $title_active_color : 'var(--wp--preset--color--secondary)';
		$styles['--timeline-title-dots-color'] = $bullets_color ? $bullets_color : '#a7a7a7';
		$styles['--timeline-title-active-dots-color'] = $bullets_active_color ? $bullets_active_color : 'var(--wp--preset--color--secondary)';
		$styles['--timeline-slider-icons-color'] = $icons_color ? $icons_color : 'var(--wp--preset--color--orange)';

		$classes = 'history-timeline-section ' . $bg_class;

		$block_attributes = array(
			'id' 	=> $html_anchor,
			'class' => esc_attr($classes),
			'style' => $this->get_style_string( $styles ),
		);

		$boxbackground_styles = $this->get_style_string(
			array(
				'background-color' => wp_kses_post($box_backgroundColor),
			)
		);

		$heading_styles = $this->get_style_string(
			array(
				'color' => wp_kses_post($heading_color),
			)
		);

		$title_styles = $this->get_style_string(
			array(
				'color' => wp_kses_post($title_color),
			)
		);

		$desc_styles = $this->get_style_string(
			array(
				'color' => wp_kses_post($desc_color),
			)
		);

		ob_start();
?>

		<div <?php echo wp_kses_post(get_block_wrapper_attributes($block_attributes)); ?> style="<?php echo esc_attr($boxbackground_styles); ?>">
			<div class="history-timeline-section__inner">
				<div class="container">
					<?php if ($heading && $show_heading) : ?>
						<div class='history-timeline-section-top'>
							<?php if ($heading) : ?>
								<h2 class="section-heading" style="<?php echo esc_attr($heading_styles); ?>"><?php echo wp_kses_post($heading); ?></h2>
							<?php endif; ?>
						</div>
					<?php endif; ?>
					<div class='history-timeline-section-bottom__wrapper'>
						<?php if (is_array($year_card) && count($year_card) > 0) { ?>
							<div class="history-timeline__wrapper">
								<div class="history-timeline">
									<?php

									foreach ($year_card as $card) {
									?>
										<div class="history-timeline-year__item">
											<div class="history-timeline-bullet" style="<?php echo esc_attr($title_styles); ?>">
												<?php
												if (! empty($card['title'])) {

												?>
													<span><?php echo wp_kses_post($card['title']); ?></h3>
													<?php
												}
													?>

											</div>
										</div>
									<?php
									}
									?>

								</div>
								<div class="history-timeline-labels">
								<?php
									foreach ($year_card as $card) {
										$image    = $card['image'];
										$image_id = ( isset( $image['id'] ) && '' !== $image['id'] ) ? $image['id'] : '';
									?>
										<div class="history-timeline--map-desc_wrapper">
											<div class="history-timeline-year--map-image">
												<?php
													if ( '' !== $image_id && is_int( $image_id ) ) {
														?>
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
														<?php
													}
												?>
											</div>
											<div class="history-timeline-year--description">
												<?php 
													if ( ! empty( $card['description'] ) ) {
														?>
															<p style="<?php echo esc_attr($desc_styles); ?>"><?php echo wp_kses_post( $card['description'] ); ?></p>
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
						<?php
						}
						?>
					</div>
				</div>
			</div>
		</div>

<?php
		$html = ob_get_clean();
		return $html;
	}
}

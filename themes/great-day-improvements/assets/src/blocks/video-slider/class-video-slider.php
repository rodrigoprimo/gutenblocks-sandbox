<?php
/**
 * Registers the great-day-improvements//video-slider block.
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
 *  Class for the great-day-improvements/video-slider block.
 */
class Video_Slider extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'video-slider';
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
				'dataArray'        => array(),
				'displayAutoslide' => false,
				'displayArrows'    => false,
				'displayDots'      => true,
				'slideToShow'      => 3,
			)
		);

		$data_array        	= $attributes['dataArray'];
		$display_autoslide 	= $attributes['displayAutoslide'];
		$display_arrows    	= $attributes['displayArrows'];
		$display_dots      	= $attributes['displayDots'];
		$display_dots      	= $attributes['displayDots'];
		$slide_to_show 		= absint( $attributes['slideToShow']);

		$slick_settings = array(
			'slidesToShow'   => $slide_to_show,
			'slidesToScroll' => $slide_to_show,
			'focusOnSelect'  => true,
			'autoplay'       => $display_autoslide,
			'arrows'         => $display_arrows,
			'dots'           => $display_dots,
			'infinite'       => true
		);

		$slick_settings_json = wp_json_encode( $slick_settings );

		ob_start();
		?>
		<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?>>
			<section class="video-section" >
				<div class="container">
					<div class="video-wrapper slick-slider" data-slick=<?php echo esc_js( $slick_settings_json ); ?>>
						<?php foreach ( $data_array as $index => $product ) : ?>
							<div class="wrapper__item">
								<div class="wrapper__box-inner">
									<?php if ( isset( $product['media'] ) ) : ?>
										<div class="timeline-item-img">
											<img src="<?php echo esc_url( $product['media'] ); ?>" alt="<?php echo esc_attr( $product['mediaAlt'] ); ?>" />
										</div>
									<?php endif; ?>
									<div class="video-details-wrapper">
									<?php if ( isset( $product['mediaurl'] ) && 'media-upload' === $product['videotype'] ) : ?>
											<video muted loop class="hidden video-div">
												<source src="<?php echo esc_url( $product['mediaurl'] ); ?>" type="video/mp4" />
											</video>
											<div class="video-overlay"></div>
										<?php endif; ?>
										<?php if ( isset( $product['youtubeurl'] ) && 'youtube' === $product['videotype'] ) : ?>
											<iframe src="<?php echo esc_url( str_replace( 'watch?v=', 'embed/', $product['youtubeurl'] ) ); ?>?controls=0" data-src="<?php echo esc_url( $product['youtubeurl'] ); ?>?enablejsapi=1&controls=0&rel=0" title="video"></iframe>
											<div class="video-overlay"></div>
										<?php endif; ?>
									</div>
								</div>
							</div>
						<?php endforeach; ?>
					</div>
					<div class="video-slider-popup">
						<div class="video-popup-content-wrapper">
							<div class="video-slider-popups-wrap"></div>
							<span class="close-popup-section"></span>
						</div>
					</div>
				</div>
			</section>
		</div>
		<?php
		$html = ob_get_clean();
		return $html;
	}
}

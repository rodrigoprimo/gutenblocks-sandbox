<?php

/**
 * Registers the great-day-improvements/guide-cards block.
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
 *  Class for the great-day-improvements/guide-cards block.
 */
class Guide_Cards extends Block_Base
{

	/**
	 * Constructor.
	 */
	public function __construct()
	{
		$this->_block = 'guide-cards';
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
		// Wrapper attribues.


		// Block attributes.
		$attributes = wp_parse_args(
			$attributes,
			array(
				'showHeading'         => true,
				'showDescription'     => true,
				'heading'             => '',
				'description'         => '',
				'bgColor'             => '',
				'headingColor'        => '',
				'descColor'           => '',
				'videoEmbedURL'       => '',
				'videos'              => [],
				'videoTitleColor'     => '',
				'videoBoxbgColor'     => '',
				'guideTitleColor'     => '',
				'guideCardbgColor'     => '',
				'guideTitleBorderColor'     => '',
				'htmlAnchor'   		  => '',
			)
		);

		$is_video_enabled       = $attributes['isVideoEnabled'];
		$is_heading_visible     = $attributes['showHeading'];
		$is_description_visible = $attributes['showDescription'];
		$heading                = $attributes['heading'];
		$description            = $attributes['description'];
		$background_color       = $attributes['bgColor'];
		$heading_color          = $attributes['headingColor'];
		$desc_color             = $attributes['descColor'];
		$video_box_color        = $attributes['videoBoxbgColor'];
		$video_title_color      = $attributes['videoTitleColor'];
		$guide_title_color      = $attributes['guideTitleColor'];
		$guide_card_bg_color    = $attributes['guideCardbgColor'];
		$video_embed_url        = $attributes['videoEmbedURL'];
		$video_item             = $attributes['videos'];
		$guide_title_border_color  = $attributes['guideTitleBorderColor'];
		$html_anchor        	= isset( $attributes['htmlAnchor'] ) ? $attributes['htmlAnchor'] : '';


		if (strpos($video_embed_url, 'https://') !== 0) {
			$video_embed_url = '';
		}

		// Styles.

		$bg_class = '';
		$styles = array();
		$heading_styles = '';
		$desc_styles = '';
		$video_box_styles = '';
		$video_title_styles = '';
		$guide_card_styles = '';
		$guide_title_styles = '';

		if ('' !== $background_color) {
			$bg_class = 'has_bg_color';
			$styles['background-color'] = sanitize_hex_color($background_color);
		}

		$classes = 'gdi-guides-with-title-media ' . $bg_class;

		$block_attributes = array(
			'class' => esc_attr($classes),
			'id' 	=> $html_anchor,
			'style' => $this->get_style_string($styles),
		);

		if ('' !== $heading_color) {

			$heading_styles = $this->get_style_string(
				array(
					'color' => sanitize_hex_color($heading_color),
				)
			);
		}

		if ('' !== $desc_color) {
			$desc_styles = $this->get_style_string(
				array(
					'color' => sanitize_hex_color($desc_color),
				)
			);
		}

		if ('' !== $video_box_color) {
			$video_box_styles = $this->get_style_string(
				array(
					'background-color' => sanitize_hex_color($video_box_color),
				)
			);
		}

		if ('' !== $video_title_color) {
			$video_title_styles = $this->get_style_string(
				array(
					'color' => sanitize_hex_color($video_title_color),
				)
			);
		}

		if ('' !== $guide_card_bg_color) {
			$guide_card_styles = $this->get_style_string(
				array(
					'background-color' => sanitize_hex_color($guide_card_bg_color),
				)
			);
		}

		if ('' !== $guide_title_color || '' !== $guide_title_border_color) {
			$style_array = array();

			if ( '' !== $guide_title_color ) {
				$style_array['color'] = sanitize_hex_color( $guide_title_color );
			}
		
			if ( '' !== $guide_title_border_color ) {
				$style_array['border-color'] = sanitize_hex_color( $guide_title_border_color );
			}
		
			if ( ! empty( $style_array ) ) {
				$guide_title_styles = $this->get_style_string( $style_array );
			}
		}

		// Wrapper attributes.
		$wrapper_attributes = get_block_wrapper_attributes($block_attributes);

		$is_not_embed = false;

		ob_start();
?>
		<div <?php echo wp_kses_post($wrapper_attributes); ?>>
			<div class="container">
				<div class="gdi-guides-with-title-media-inner">
					<div class="title-desc">
						<?php if ($is_heading_visible && $heading) : ?>
							<h2 class="gdi-guides-with-title-media__heading" style="<?php echo esc_attr($heading_styles); ?>"><?php echo wp_kses_post($heading); ?></h2>
						<?php endif; ?>
						<?php if ($is_description_visible && $description) : ?>
							<p class="gdi-guides-with-title-media__description" style="<?php echo esc_attr($desc_styles); ?>"><?php echo wp_kses_post($description); ?></p>
						<?php endif; ?>
					</div>
					<div class="gdi-guides-rows">
						<?php if (count($video_item) > 0) : ?>
							<?php foreach ($video_item as $index => $data) : ?>
								<?php
								$is_video_enabled = isset($data['isVideoEnabled']) ? $data['isVideoEnabled'] : false;
								if ('video' === $data['mediaType']) {
									$is_not_embed = true;
								} ?>
								<?php if ($is_video_enabled || $is_not_embed || (isset($data['mediaType']) && $data['mediaType'] === 'image')) : ?>
									<div class="gdi-guide-row" style="<?php echo esc_attr($guide_card_styles); ?>">
										<div class="title-wrap" style="<?php echo esc_attr($guide_card_styles); ?>">
											<h3 class="" style="<?php echo esc_attr($guide_title_styles); ?>"><?php echo wp_kses_post($data['guideTitle']); ?></h3>
										</div>
										<div class="img-wrap">
											<div class="gdi-guide-row__image">
												<div class="gdi-guide-row__video" style="<?php echo esc_attr($video_box_styles); ?>">
													<?php if ($is_not_embed) : ?>
														<div data-embed="false"></div>
													<?php endif; ?>
													<?php if ($is_video_enabled) : ?>
														<?php if ('' !== $data['videoEmbedURL']) : ?>
															<iframe
																id="videoIframe"
																width="500"
																height="300"
																src="<?php echo esc_url($data['videoEmbedURL']); ?>"
																frameborder="0"
																allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
																allowfullscreen></iframe>
															<?php if (!$this->is_youtube_video($data['videoEmbedURL'])) : ?>
																<?php if ('' !== $data['videoTitle']) : ?>
																<div class="play-icon-btn" style="<?php echo esc_attr($video_box_styles); ?>">
																	<a href="#">
																		<img width="35" height="35" alt="play-video-icon" src="<?php echo esc_url(GREAT_DAY_IMPROVEMENTS_SRC_IMG_URI . '/play-white-icon.svg'); ?>"> 
																		<p class="" style="<?php echo esc_attr($video_title_styles); ?>"><?php echo wp_kses_post($data['videoTitle']); ?></p>
																	</a>
																</div>
																<?php endif; ?>
															<?php endif; ?>
														<?php endif; ?>
													<?php elseif ('image' === $data['mediaType'] && $data['mediaID']) : ?>
														<div class="guide-img-wrap">
															<?php
															$image_html = wp_get_attachment_image(
																$data['mediaID'],
																'full',
																false,
																array('class' => 'gdi-guide-row__img')
															);
															echo wp_kses_post($image_html);
															if ('' !== $data['videoTitle']) : ?>
																<div class="play-icon-btn" style="<?php echo esc_attr($video_box_styles); ?>">
																	<a href="#">
																		<img width="35" height="35" alt="play-video-icon" src="<?php echo esc_url(GREAT_DAY_IMPROVEMENTS_SRC_IMG_URI . '/play-white-icon.svg'); ?>"> 
																		<p class="" style="<?php echo esc_attr($video_title_styles); ?>"><?php echo wp_kses_post($data['videoTitle']); ?></p>
																	</a>
																</div>
															<?php endif; ?>
														
														</div>
													<?php elseif ('video' === $data['mediaType']) : ?>
														<video id="videoElement" width="500" height="300">
															<source src="<?php echo esc_url($data['mediaURL']); ?>" type="<?php echo esc_attr($data['mediaMime']); ?>">
														</video>
														<?php if ('' !== $data['videoTitle']) : ?>
														<div class="play-icon-btn" style="<?php echo esc_attr($video_box_styles); ?>">
															<a href="#">
																<img width="35" height="35" alt="play-video-icon" src="<?php echo esc_url(GREAT_DAY_IMPROVEMENTS_SRC_IMG_URI . '/play-white-icon.svg'); ?>"> 
																<p class="" style="<?php echo esc_attr($video_title_styles); ?>"><?php echo wp_kses_post($data['videoTitle']); ?></p>
															</a>
														</div>
														<?php endif; ?>
													<?php endif; ?>
												</div>
											</div>
										</div>
									</div>
								<?php endif; ?>
							<?php endforeach; ?>
						<?php endif; ?>
					</div>
				</div>
			</div>
		</div>
<?php
		return ob_get_clean();
	}
}

<?php
/**
 * Registers the great-day-improvements/service-video-cnt block.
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
 *  Class for the great-day-improvements/service-video-cnt block.
 */
class Service_Video_Cnt extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'service-video-cnt';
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
					'isVideoEnabled'      => true,
					'showHeading'         => true,
					'showDescription'     => true,
					'heading'             => '',
					'description'         => '',
					'bgColor'             => '',
					'headingColor'        => '',
					'descColor'           => '',
					'thumbnailURL'        => '',
					'mediaMime'           => '',
					'mediaType'           => '',
					'mediaURL'            => '',
					'mediaAlt'            => '',
					'mediaWidth'          => '',
					'mediaHeight'         => '',
					'videoEmbedURL'       => '',
					'videos'              => [],
					'videoTitleColor'     => '',
					'videoBoxbgColor'     => '',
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
			$thumbnail_url          = $attributes['thumbnailURL'];
			$media_mime             = $attributes['mediaMime'];
			$media_type             = $attributes['mediaType'];
			$media_alt              = $attributes['mediaAlt'];
			$media_url              = $attributes['mediaURL'];
			$video_embed_url        = $attributes['videoEmbedURL'];
			$media_id               = $attributes['mediaID'];
			$video_item             = $attributes['videos'];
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
			if('' !== $background_color){
				$bg_class = 'has_bg_color';
				$styles['background-color'] = sanitize_hex_color( $background_color );
			}

			$classes = 'gdi-services-with-media-two-column ' . $bg_class;
			
			$block_attributes = array(
				'class' => esc_attr( $classes ),
				'id' 	=> $html_anchor,
				'style' => $this->get_style_string( $styles ),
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

			// Wrapper attributes.
			$wrapper_attributes = get_block_wrapper_attributes($block_attributes);
	
			$is_not_embed = false;
	
			ob_start();
	?>
			<div <?php echo wp_kses_post($wrapper_attributes); ?>>
				<div class="container">
					<div class="gdi-services-with-media-two-column-inner">
						<div class="title-desc">
						<?php if ( $is_heading_visible && $heading ) : ?>
							<h2 class="section-heading" style="<?php echo esc_attr( $heading_styles ); ?>"><?php echo wp_kses_post( $heading ); ?></h2>
						<?php endif; ?>
						<?php if ( $is_description_visible && $description ) : ?>
							<p class="section-sub-heading" style="<?php echo esc_attr( $desc_styles ); ?>"><?php echo wp_kses_post( $description ); ?></p>
						<?php endif; ?>
						</div>
						<div class="gdi-services-two-columns">
								<?php if ( count( $video_item ) > 0 ) : ?>
									<?php foreach ( $video_item as $index => $data ) : ?>
										<?php 
										$is_video_enabled = isset($data['isVideoEnabled']) ? $data['isVideoEnabled'] : false;
										if ('video' === $data['mediaType'] ) {
											$is_not_embed = true;
										} ?>
											<?php if ($is_video_enabled || $is_not_embed || (isset($data['mediaType']) && $data['mediaType'] === 'image')) : ?>
												<div class="gdi-service-column">
													<div class="gdi-services-two-columns__image">
														<div class="gdi-services-two-columns__video" style="<?php echo esc_attr($video_box_styles); ?>">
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
																		<div class="play-icon">
																			<img width="85" height="85" class="gdi-services-two-columns__video-play-btn" alt="play-video-icon" data-tag="iframe" src="<?php echo esc_url(GREAT_DAY_IMPROVEMENTS_SRC_IMG_URI . '/play-orange-icon.svg'); ?>">
																		</div>
																	<?php endif; ?>
																<?php endif; ?>
															<?php elseif ('image' === $data['mediaType'] && $data['mediaID']) : ?>
																<div class="img-wrap">
																	<?php 
																		$image_html = wp_get_attachment_image(
																			$data['mediaID'],
																			'full',
																			false,
																			array('class' => 'gdi-services-two-columns__img')
																		);
																		echo wp_kses_post($image_html);
																	?>
																</div>
															<?php elseif ('video' === $data['mediaType']) : ?>
																<video id="videoElement" width="500" height="300">
																	<source src="<?php echo esc_url($data['mediaURL']); ?>" type="<?php echo esc_attr($data['mediaMime']); ?>">
																</video>
																<div class="play-icon">
																	<img width="85" height="85" class="gdi-services-two-columns__video-play-btn" alt="play-video-icon" data-tag="iframe" src="<?php echo esc_url(GREAT_DAY_IMPROVEMENTS_SRC_IMG_URI . '/play-orange-icon.svg'); ?>">
																</div>
															<?php endif; ?>
															<?php if ($is_not_embed || ('image' === $data['mediaType'] && $data['mediaID'])) : ?>
																<?php if ('' !== $data['videoTitle']) : ?>
																	<div class="video-title">
																		<h3 class="" style="<?php echo esc_attr($video_title_styles); ?>"><?php echo wp_kses_post($data['videoTitle']); ?></h3>
																	</div>
																<?php endif; ?>
															<?php endif; ?>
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


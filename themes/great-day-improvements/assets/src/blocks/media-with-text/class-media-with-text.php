<?php
/**
 * Registers the great-day-improvements/media-with-text block.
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
 *  Class for the great-day-improvements/media-with-text block.
 */
class Media_With_Text extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'media-with-text';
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
				$attr = array(
					'class' => 'media-with-text',
				);
		
				// Block attributes.
				$attributes = wp_parse_args(
					$attributes,
					array(
						'isVideoEnabled'      => true,
						'isSubHeadingVisible' => true,
						'subHeading'          => '',
						'description'         => '',
						'backgroundColor'     => '',
						'headingColor'        => '',
						'descriptionColor'    => '',
						'thumbnailURL'        => '',
						'mediaMime'           => '',
						'mediaType'           => '',
						'mediaURL'            => '',
						'mediaAlt'            => '',
						'mediaWidth'          => '',
						'mediaHeight'         => '',
						'videoEmbedURL'       => '',
					)
				);
		
				$is_video_enabled       = $attributes['isVideoEnabled'];
				$is_sub_heading_visible = $attributes['isSubHeadingVisible'];
				$sub_heading            = $attributes['subHeading'];
				$description            = $attributes['description'];
				$background_color       = $attributes['backgroundColor'];
				$heading_color          = $attributes['headingColor'];
				$desc_color             = $attributes['descriptionColor'];
				$thumbnail_url          = $attributes['thumbnailURL'];
				$media_mime             = $attributes['mediaMime'];
				$media_type             = $attributes['mediaType'];
				$media_url              = $attributes['mediaURL'];
				$video_embed_url        = $attributes['videoEmbedURL'];
				$media_id               = $attributes['mediaID'];
		
				if ( strpos( $video_embed_url, 'https://' ) !== 0 ) {
					$video_embed_url = '';
				}

				if ( '' !== $background_color ) {
					$background_styles = $this->get_style_string(
						array(
							'background-color' => sanitize_hex_color( $background_color ),
						)
					);
				}

				if ( '' !== $heading_color ) {

					$heading_styles = $this->get_style_string(
						array(
							'color' => sanitize_hex_color( $heading_color ),
						)
					);
				}

				if ( '' !== $desc_color ) {
					$desc_styles = $this->get_style_string(
						array(
							'color' => sanitize_hex_color( $desc_color ),
						)
					);
				}
		
				// Set elements attributes.
				$inner_classes = array(
					'media-with-text__inner',
				);
		
				$inner_attr = array(
					'class' => $this->get_classes( $inner_classes ),
				);
		
				// Wrapper attributes.
				$wrapper_attributes = get_block_wrapper_attributes( $attr );
		
				$is_not_embed = false;
		
				if ( 'video' === $media_type ) {
					$is_not_embed = true;
				}
		
				ob_start();
				?>
				<div <?php echo wp_kses_post( $wrapper_attributes ); ?> >
					<div class="container">
						<div <?php echo wp_kses_post( $this->get_html_attributes( $inner_attr ) ); ?>>
							<?php if ( $is_video_enabled ||  $is_not_embed || $media_type==='image'  ) : ?>
								<div class="media-with-text__media">
									<?php if ( $is_not_embed ) : ?>
										<div data-embed="false"></div>
									<?php endif; ?>
									<?php if ( $is_video_enabled ) : ?>
										<?php if ( '' !== $video_embed_url ) : ?>
											<iframe
												id="videoIframe"
												width="560"
												height="500"
												src="<?php echo esc_url( $video_embed_url ); ?>"
												frameborder="0"
												allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
												allowfullscreen
											></iframe>
											<?php
											if ( ! $this->is_youtube_video( $video_embed_url ) ) :
												?>
												<img width="125" height="125" class="media-with-text__video-play-btn" data-tag="iframe" src="<?php echo esc_url( GREAT_DAY_IMPROVEMENTS_SRC_IMG_URI . '/ic-play.svg' ); ?>">
											<?php endif; ?>
										<?php endif; ?>
									<?php else : ?>
										<?php
								
										if ( 'image' === $media_type ) :
											$image_html = wp_get_attachment_image(
												$media_id,
												'full',
												false,
												array( 'class' => 'media-with-text__img ' )
											);
											echo wp_kses_post( $image_html );
											?>
										<?php elseif ( 'video' === $media_type ) : ?>
											<video id="videoElement" width="800" height="400" poster="<?php echo esc_url( $thumbnail_url ); ?>">
												<source src="<?php echo esc_url( $media_url ); ?>" type="<?php echo esc_attr( $media_mime ); ?>">
											</video>
											<img width="125" height="125" class="media-with-text__video-play-btn" data-tag="video" src="<?php echo esc_url( GREAT_DAY_IMPROVEMENTS_SRC_IMG_URI . '/ic-play.svg' ); ?>">
										<?php endif; ?>
									<?php endif; ?>
								</div>
							<?php endif; ?>
							<?php if ( '' !== $description || '' !== $sub_heading ) : ?>
								<div class="media-with-text__content" style="<?php echo esc_attr( $background_styles ); ?>">
									<?php if ( $is_sub_heading_visible && '' !== $sub_heading ) : ?>
										<h2 class="media-with-text__subheading" style="<?php echo esc_attr( $heading_styles ); ?>"><?php echo wp_kses_post( $sub_heading ); ?></h2>
									<?php endif; ?>
									<?php if ( '' !== $description ) : ?>
										<p class="media-with-text__description" style="<?php echo esc_attr( $desc_styles ); ?>"><?php echo wp_kses_post( $description ); ?></p>
									<?php endif; ?>
								</div>
							<?php endif; ?>
						</div>
					</div>
				</div>
				<?php
				return ob_get_clean();
	}
}

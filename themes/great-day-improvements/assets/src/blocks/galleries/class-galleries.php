<?php
/**
 * Registers the great-day-improvements/Galleries block.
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
 * Galleries class.
 */
class Galleries extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'galleries';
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
				'blockID'          => '',
				'layout'           => 'full',
				'galleryItems'     => array(),
				'videoControls'    => false,
				'videoAutoPlay'    => false,
				'videoLoop'        => false,
				'videoMuted'       => false,
				'customPlayerIcon' => true,
				'videoBtnGradient' => '',
				'styleLayout'      => 'layout-1',
				'modalToggle'      => true,
				'captionToggle'    => true,
			)
		);

		$block_id           = $attributes['blockID'];
		$layout             = $attributes['layout'];
		$gallery_items      = $attributes['galleryItems'];
		$video_controls     = $attributes['videoControls'];
		$video_auto_play    = $attributes['videoAutoPlay'];
		$video_loop         = $attributes['videoLoop'];
		$video_muted        = $attributes['videoMuted'];
		$custom_player_icon = $attributes['customPlayerIcon'];
		$video_btn_gradient = $attributes['videoBtnGradient'];
		$style_layout       = $attributes['styleLayout'];
		$modal_toggle       = $attributes['modalToggle'];
		$caption_toggle     = $attributes['captionToggle'];

		$classes = 'gdi_gallery';
		if ( $modal_toggle ) {
			$classes .= ' has_gallery_modal';
		}

		$layout_class = $style_layout . ' gdi_gallery__main';

		$play_pause_classes = 'gdi_gallery__video-btn dashicons';
		if ( $video_auto_play && $video_muted ) {
			$play_pause_classes .= ' is_playing';
		}
		$play_pause_classes .= ' ' . $video_btn_gradient;

		$allowed_tags = array(
			'iframe' => array(
				'src'             => true,
				'width'           => true,
				'height'          => true,
				'style'           => true,
				'frameborder'     => true,
				'allowfullscreen' => true,
				'loading'         => true,
				'referrerpolicy'  => true,
			),
		);

		$block_attributes = array(
			'id'    => esc_attr( $block_id ),
			'class' => esc_attr( $classes ),
		);

		ob_start();
		?>
		<div <?php echo wp_kses_post( get_block_wrapper_attributes( $block_attributes ) ); ?>>
		<div class="container-<?php echo esc_attr( $layout ); ?>">
			<?php if ( count( $gallery_items ) > 0 ) : ?>
				<div class="<?php echo esc_attr( $layout_class ); ?>">
					<?php foreach ( $gallery_items as $index => $data ) : ?>
						<?php
						if ( 0 < $index && 'layout-2' === $style_layout ) {
							continue;}
						?>
						<?php if ( $data['mediaURL'] || $data['mediaEmbedCode'] ) : ?>
							<div class="gdi_gallery__item" data-embed="<?php echo esc_attr( $data['mediaType'] ) ? esc_attr( $data['mediaType'] ) : false; ?>" data-item="<?php echo esc_attr( $index ); ?>">
								<div class="gdi_gallery__item-inner">
									<div class="gdi_gallery__media">
									<?php if ( $data['mediaURL'] && 'video' === $data['mediaType'] ) : ?>
											<?php if ( ! $video_controls && $custom_player_icon ) : ?>
												<button class="<?php echo esc_attr( $play_pause_classes ); ?>"></button>
											<?php endif; ?>
											<video class="<?php echo $video_auto_play && $video_muted ? 'is_playing' : ''; ?>"
											<?php
											if ( $video_auto_play ) :
												?>
											autoplay <?php endif; ?>
											<?php
											if ( $video_loop ) :
												?>
											loop <?php endif; ?>
											<?php
											if ( $video_muted ) :
												?>
											muted <?php endif; ?>
											<?php
											if ( $video_controls ) {
												echo 'controls';}
											?>
											>
												<source src="<?php echo esc_url( $data['mediaURL'] ); ?>" type="<?php echo esc_attr( $data['mediaMime'] ); ?>"></source>
											</video>
										<?php elseif ( $data['mediaURL'] ) : ?>
											<img width="<?php echo esc_attr( $data['mediaWidth'] ); ?>" height="<?php echo esc_attr( $data['mediaHeight'] ); ?>" src="<?php echo esc_url( $data['mediaURL'] ); ?>" alt="<?php echo esc_attr( $data['mediaAlt'] ); ?>" data-src="<?php echo esc_url( $data['mediaURL'] ); ?>" />
										<?php endif; ?>
										<?php if ( $data['mediaEmbedCode'] && 'youtube' === $data['mediaType'] ) : ?>
											<RawHTML><?php echo wp_kses( $data['mediaEmbedCode'], $allowed_tags ); ?></RawHTML>
										<?php endif; ?>
									</div>
								</div>
							</div>
						<?php endif; ?>
					<?php endforeach; ?>
				</div>
			<?php endif; ?>
		</div>
		<?php if ( $modal_toggle ) : ?>
			<div class="gallery_modal__container">
				<div class="gallery_modal__wrapper">
					<button class="gallery_modal__close">
						<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M0.32 3.58L3.17 0.73L7.73 5.29L12.29 0.73L15.14 3.58L10.58 8.14L15.14 12.7L12.29 15.55L7.73 10.99L3.17 15.55L0.32 12.7L4.88 8.14L0.32 3.58Z" fill="white"/>
						</svg>
					</button>
					<div class="gallery_modal__body">
						<?php foreach ( $gallery_items as $index => $data ) : ?>
							<?php
							$model_item_class = 'gallery_modal__content';
							if ( 0 === $index ) {
								$model_item_class .= ' gallery_modal__first active';
							}
							?>
							<?php if ( $data['mediaURL'] || $data['mediaEmbedCode'] ) : ?>
								<div class="<?php echo esc_attr( $model_item_class ); ?>" data-modal-item="<?php echo esc_attr( $index ); ?>">
								<?php if ( $data['mediaURL'] && 'video' === $data['mediaType'] ) : ?>
										<?php if ( ! $video_controls && $custom_player_icon ) : ?>
											<button class="<?php echo esc_attr( $play_pause_classes ); ?>"></button>
										<?php endif; ?>
										<video class="<?php echo $video_auto_play && $video_muted ? 'is_playing' : ''; ?>"
										<?php
										if ( $video_auto_play ) :
											?>
											autoplay <?php endif; ?>
										<?php
										if ( $video_loop ) :
											?>
											loop <?php endif; ?>
										<?php
										if ( $video_muted ) :
											?>
											muted <?php endif; ?>
											<?php
											if ( $video_controls ) {
												echo 'controls';}
											?>
											>
											<source src="<?php echo esc_url( $data['mediaURL'] ); ?>" type="<?php echo esc_attr( $data['mediaMime'] ); ?>"></source>
										</video>
										<?php if ( $data['mediaCaption'] && $caption_toggle ) : ?>
											<span><?php echo esc_html( $data['mediaCaption'] ); ?></span>
										<?php endif; ?>
									<?php elseif ( $data['mediaURL'] ) : ?>
										<img width="<?php echo esc_attr( $data['mediaWidth'] ); ?>" height="<?php echo esc_attr( $data['mediaHeight'] ); ?>" src="<?php echo esc_url( $data['mediaURL'] ); ?>" alt="<?php echo esc_attr( $data['mediaAlt'] ); ?>" data-src="<?php echo esc_url( $data['mediaURL'] ); ?>" />
										<?php if ( $data['mediaCaption'] && $caption_toggle ) : ?>
											<span><?php echo esc_html( $data['mediaCaption'] ); ?></span>
										<?php endif; ?>
									<?php endif; ?>
									<?php if ( $data['mediaEmbedCode'] && 'youtube' === $data['mediaType'] ) : ?>
										<RawHTML><?php echo wp_kses( $data['mediaEmbedCode'], $allowed_tags ); ?></RawHTML>
									<?php endif; ?>
								</div>
							<?php endif; ?>
						<?php endforeach; ?>
					</div>
					<?php if ( 0 < count( $gallery_items ) && 'layout-1' === $style_layout ) : ?>
						<div class="gallery_modal__nav">
							<button class="gallery_modal__navleft">
								<svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path d="M0.32 7.14L3.56 0.66H7.76L4.46 7.14L7.76 13.62H3.56L0.32 7.14Z" fill="white"/>
								</svg>
							</button>
							<div class="gallery_modal__count">
								<span class="gallery_modal__item_current">1</span> / 
								<span class="gallery_modal__item_total"><?php echo count( $gallery_items ); ?></span>
							</div>
							<button class="gallery_modal__navright">
								<svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path d="M4.52 0.66L7.76 7.14L4.52 13.62H0.32L3.62 7.14L0.32 0.66H4.52Z" fill="white"/>
								</svg>
							</button>
						</div>
					<?php endif; ?>
				</div>
			</div>
		<?php endif; ?>
	</div>
		<?php
		$html = ob_get_clean();
		return $html;
	}
}

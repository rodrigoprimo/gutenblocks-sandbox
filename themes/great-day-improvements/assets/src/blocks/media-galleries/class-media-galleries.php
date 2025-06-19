<?php
/**
 * Registers the great-day-improvements/media-galleries block.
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
 *  Class for the great-day-improvements/media-galleries block.
 */
class Media_Galleries extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'media-galleries';
		$this->setup_hooks();
	}

	/**
	 * To register action/filter.
	 *
	 * @return void
	 */
	protected function setup_hooks() {
		add_action( 'wp_ajax_gdi_get_media_gallery', array( $this, 'gdi_get_media_gallery' ) );
		add_action( 'wp_ajax_nopriv_gdi_get_media_gallery', array( $this, 'gdi_get_media_gallery' ) );
	}

	public function gdi_get_media_gallery() {
		
		check_ajax_referer( 'ajax_nonce', 'nonce' );

		$service  = filter_input( INPUT_POST, 'service', FILTER_SANITIZE_NUMBER_INT );
		$brand    = filter_input( INPUT_POST, 'brand', FILTER_SANITIZE_NUMBER_INT );
		$location = filter_input( INPUT_POST, 'location', FILTER_SANITIZE_NUMBER_INT );
		$limit    = filter_input( INPUT_POST, 'limit', FILTER_SANITIZE_NUMBER_INT );
		$limit    = isset( $limit ) && ! empty( $limit ) ? $limit : 10;

		$query_args = array(
			'post_type'      => 'attachment',
			'post_mime_type' => array( 'image', 'video' ),
			'post_status'    => 'inherit',
			'posts_per_page' => $limit,
			'no_found_rows'  => true,
			'fields'         => 'ids',
		);

		$tax_query = array( 'relation' => 'AND' );

		if ( isset( $service ) && ! empty( $service ) ) {
			$tax_query[] = array(
				'taxonomy' => 'service-type',
				'terms'    => $service,
			);
		}
		if ( isset( $location ) && ! empty( $location ) ) {
			$tax_query[] = array(
				'taxonomy' => 'locations',
				'terms'    => $location,
			);
		}
		if ( count( $tax_query ) > 1 ) {
			$query_args['tax_query'] = $tax_query; //phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query
		} else {
			$query_args['update_post_term_cache'] = false;
		}

		if ( isset( $brand ) && ! empty( $brand ) ) {
			$query_args['meta_query'] = array( //phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
				'relation' => 'AND',
				array(
					'key'     => 'associated_brands',
					'value'   => '"' . $brand . '"',
					'compare' => 'LIKE',
				),
			);
		} else {
			$query_args['update_post_meta_cache'] = false;
		}

		$media_query = new \WP_Query( $query_args );
		$media_ids   = $media_query->posts;

		if ( is_array( $media_ids ) && count( $media_ids ) > 0 ) {
			$media           = array();
			$video_thumbnail = GREAT_DAY_IMPROVEMENTS_SRC_IMG_URI . '/video-thumbnail.jpg';
			foreach ( $media_ids as $media_id ) {
				$mime_type = get_post_mime_type( $media_id );
				$alt_text  = get_post_meta( $media_id, '_wp_attachment_image_alt', true );
				$alt_text  = $alt_text ?: get_the_title( $media_id );
				$media_url = wp_get_attachment_url( $media_id );
				$type      = '';
				
				if ( strpos( $mime_type, 'video') !== false ) {
					$thumbnail_url = $video_thumbnail;
					$type          = 'video';
				} else {
					$thumbnail_url = wp_get_attachment_image_src( $media_id, 'thumbnail' )[0] ?? $media_url;
					$type          = 'image';
				}
				$media[] = array(
					'type'          => $type,
					'alt'           => $alt_text,
					'media_url'     => $media_url,
					'thumbnail_url' => $thumbnail_url,
					'mime_type'     => $mime_type,
				);
			}
			wp_send_json_success( $media );
		} else {
			wp_send_json_error( array( 'msg' => 'Media not found.' ) );
		}
	}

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
				'cards'             => array(),
				'bgcolor'           => '',
				'htmlAnchor'        => '',
			)
		);
		
		
		$cards        = isset( $attributes['cards'] ) && ! empty( $attributes['cards'] ) ? $attributes['cards'] : array();
		$bg_color     = $attributes['bgColor'];
		$html_anchor  = isset( $attributes['htmlAnchor'] ) ? $attributes['htmlAnchor'] : '';
		$html         = '';
		$block_style  = array();
		$title_styles = '';
		$desc_styles  = '';
		$bg_class     = '';

		if ( ! empty( $bg_color ) ) {
			$block_style['background-color'] = $bg_color;
			$bg_class = 'has_bg_color ';
		}

		if ( isset( $attributes['titleColor'] ) && ! empty( $attributes['titleColor'] ) ) {
			$title_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['titleColor'] ) ) . '"';
		}
		if ( isset( $attributes['descriptionColor'] ) && ! empty( $attributes['descriptionColor'] ) ) {
			$desc_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['descriptionColor'] ) ) . '"';
		}

		$grid_main_class = array(
			'gallery-grid__inner',
		);

		// Element Attributes.
		$grid_attr = array(
			'class' => $this->get_classes( $grid_main_class ),
		);

		$classes = 'gallery-grid-wrapper ' . $bg_class;

		$wrapper_attributes = get_block_wrapper_attributes(
			array(
				'class' => $classes,
				'id'    => $html_anchor,
				'style' => $this->get_style_object( $block_style ),
			)
		);
		
		if ( is_array( $cards ) && count( $cards ) > 0 ) {
			ob_start();
			?>
			<div <?php echo wp_kses_post( $wrapper_attributes ); ?>>
				<div class="container">
					<div <?php echo wp_kses_post( $this->get_html_attributes( $grid_attr ) ); ?> >
						<?php
						foreach ( $cards as $card ) {
							$image    = $card['image'];
							$image_id = ( isset( $image['id'] ) && '' !== $image['id'] ) ? $image['id'] : '';
							$service  = isset( $card['service']['value'] ) && ! empty( $card['service']['value'] ) ? $card['service']['value'] : '';
							$brand    = isset( $card['brand']['value'] ) && ! empty( $card['brand']['value'] ) ? $card['brand']['value'] : '';
							$location = isset( $card['location']['value'] ) && ! empty( $card['location']['value'] ) ? $card['location']['value'] : '';
							$limit    = isset( $card['limit'] ) && ! empty( $card['limit'] ) ? $card['limit'] : 10;
							?>
							<div class="gallery-item__wrap" data-service="<?php echo esc_attr( $service ); ?>" data-brand="<?php echo esc_attr( $brand ); ?>" data-location="<?php echo esc_attr( $location ); ?>" data-limit="<?php echo esc_attr( $limit ); ?>">
								<?php
								if ( ! empty( $image_id ) && is_int( $image_id ) ) {
									?>
									<div class="gallery-grid__image">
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
								<div class="gallery-grid__content-box">
									<div class="gallery-grid__content-box-title">
										<?php if ( ! empty( $card['title'] ) ) : ?>
											<h2 <?php echo wp_kses_post( $title_styles ); ?>><?php echo wp_kses_post( $card['title'] ); ?></h2>
										<?php endif; ?>
									</div>
									<?php if ( ! empty( $card['description'] ) ) : ?>
										<p <?php echo wp_kses_post( $desc_styles ); ?>><?php echo wp_kses_post( $card['description'] ); ?></p>
									<?php endif; ?>
								</div>
							</div>
							<?php
						}
						?>
					</div>
				</div>
				<div class="gallery-popup">
					<div class="gallery-popup-content-wrapper">
						<div class="gallery-popup-top"></div>						
						<div class="gallery-popup-content">
							<div class="gallery-main__slider">
							</div>
							<div class="gallery-thumb__slider">
							</div>
						</div>
					</div>
				</div>
			</div>
			<?php
			$html = ob_get_clean();
		}

		return $html;
	}
}

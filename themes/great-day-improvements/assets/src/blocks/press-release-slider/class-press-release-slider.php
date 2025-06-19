<?php
/**
 * Registers the great-day-improvements/press-release-slider block.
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
 * Press Release Slider class.
 */
class Press_Release_Slider extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'press-release-slider';
		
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
				'postLimit'       => '',
				'orderBy'         => '',
				'showBtn'         => '',
				'titleColor'      => '',
				'descColor'       => '',
				'btnBgColor'      => '',
				'btnTxtColor'     => '',
				'autoPlay'        => true,
				'arrowVisibility' => true,
			)
		);

		
		$title_styles  = '';
		$desc_styles   = '';
		$btn_styles    = '';
		$cat_styles    = '';
		$block_style    = array();
		if ( isset( $attributes['titleColor'] ) && ! empty( $attributes['titleColor'] ) ) {
			$title_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['titleColor'] ) ) . '"';
		}
		if ( isset( $attributes['descColor'] ) && ! empty( $attributes['descColor'] ) ) {
			$desc_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['descColor'] ) ) . '"';
		}
		if ( isset( $attributes['catColor'] ) && ! empty( $attributes['catColor'] ) ) {
			$cat_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['catColor'] ) ) . '"';
		}
		if ( isset( $attributes['borderColor'] ) && ! empty( $attributes['borderColor'] ) ) {
			$block_style['border-color'] = $attributes['borderColor'];
		}
		$btn_styles_details = array();
		if ( isset( $attributes['btnBgColor'] ) && ! empty( $attributes['btnBgColor'] ) ) {
			$btn_styles_details['background-color'] = $attributes['btnBgColor'];
		}
		if ( isset( $attributes['btnTxtColor'] ) && ! empty( $attributes['btnTxtColor'] ) ) {
			$btn_styles_details['color'] = $attributes['btnTxtColor'];
		}
		if ( count( $btn_styles_details ) > 0 ) {
			$btn_styles = 'style="' . $this->get_style_string( $btn_styles_details ) . '"';
		}

		$post_limit  = isset( $attributes['postLimit'] ) ? $attributes['postLimit'] : 15;
		$order_by    = isset( $attributes['orderBy'] ) ? $attributes['orderBy'] : 'date_desc';
		$auto_play   = isset( $attributes['autoPlay'] ) ? $attributes['autoPlay'] : true;
		$arrow_vis   = isset( $attributes['arrowVisibility'] ) ? $attributes['arrowVisibility'] : true;
		$show_button = isset( $attributes['showBtn'] ) ? $attributes['showBtn'] : true;
		$show_desc   = isset( $attributes['showDesc'] ) ? $attributes['showDesc'] : true;
		$show_cat    = isset( $attributes['showCat'] ) ? $attributes['showCat'] : true;
		$button_text = isset( $attributes['btnText'] ) && ! empty( $attributes['btnText'] ) ? $attributes['btnText'] : 'Learn More';

		$classes          = 'gdi-press-release--slider';
		$block_attributes = array(
			'class' => esc_attr( $classes ),
			'style' => $this->get_style_object( $block_style ),
		);

		$query_args = array(
			'post_type'      => 'news',
			'posts_per_page' => $post_limit,
			'post_status'    => 'publish',
			'no_found_rows'  => true,
		);

		$tax_query = array( 'relation' => 'AND' );

		if ( isset( $attributes['service']['value'] ) && ! empty( $attributes['service']['value'] ) ) {
			$tax_query[] = array(
				'taxonomy' => 'service-type',
				'terms'    => $attributes['service'],
			);
		}
		if ( isset( $attributes['location']['value'] ) && ! empty( $attributes['location']['value'] ) ) {
			$tax_query[] = array(
				'taxonomy' => 'locations',
				'terms'    => $attributes['location']['value'],
			);
		}
		if ( count( $tax_query ) > 1 ) {
			$query_args['tax_query'] = $tax_query; //phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query
		} else {
			$query_args['update_post_term_cache'] = false;
		}

		$meta_query = array( 'relation' => 'AND' );
		if ( isset( $attributes['brand']['value'] ) && ! empty( $attributes['brand']['value'] ) ) {
			$meta_query[] = array(
				'key'     => 'associated_brands',
				'value'   => '"' . $attributes['brand']['value'] . '"',
				'compare' => 'LIKE',
			);
		}
		if ( isset( $attributes['isSticky'] ) && $attributes['isSticky'] ) {
			$meta_query[] = array(
				'key'     => 'is_sticky',
				'value'   => '1',
				'compare' => '=',
			);
		}
		if ( count( $meta_query ) > 1 ) {
			$query_args['meta_query'] = $meta_query; //phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
		} else {
			$query_args['update_post_meta_cache'] = false;
		}

		if ( 'date_asc' === $order_by ) {
			$query_args['order']   = 'ASC';
			$query_args['orderby'] = 'date';
		} elseif ( 'title_asc' === $order_by ) {
			$query_args['order']   = 'ASC';
			$query_args['orderby'] = 'title';
		} elseif ( 'title_desc' === $order_by ) {
			$query_args['order']   = 'DESC';
			$query_args['orderby'] = 'title';
		} else {
			$query_args['order']   = 'DESC';
			$query_args['orderby'] = 'date';
		}
		
		$query_results = new \WP_Query( $query_args );
		ob_start();
		?>
		<div <?php echo wp_kses_post( get_block_wrapper_attributes( $block_attributes ) ); ?> data-auto="<?php echo esc_attr( $auto_play ); ?>" data-arrow="<?php echo esc_attr( $arrow_vis ); ?>">
			<?php
			if ( $query_results->have_posts() ) {
				?>
				<div class="gdi-press-release--slider__items">
					<?php
					$placeholder_img = GREAT_DAY_IMPROVEMENTS_SRC_IMG_URI . '/placeholder.png';
					while ( $query_results->have_posts() ) :
						
						$query_results->the_post();
						$topic_terms = get_the_terms( get_the_ID(), 'topic' );
						?>
						<div class="press-release--slider__item">
							<?php if ( has_post_thumbnail() ) : ?>
								<?php the_post_thumbnail(); ?>
							<?php else : ?>
								<img src="<?php echo esc_url( $placeholder_img ); ?>" alt="<?php the_title(); ?>" />
							<?php endif; ?>
							<div class="item-content__details">
								<div class="container">
									<?php if ( $show_cat && $topic_terms && ! is_wp_error( $topic_terms ) && isset( $topic_terms[0] ) ) : ?>
										<span class="release-cat" <?php echo wp_kses_post( $cat_styles ); ?>><?php echo esc_html( $topic_terms[0]->name ); ?></span>
									<?php endif; ?>
									<h2 class="banner-heading" <?php echo wp_kses_post( $title_styles ); ?>><?php the_title(); ?></h2>
									<?php if ( $show_desc ) : ?>										
										<p <?php echo wp_kses_post( $desc_styles ); ?>><?php echo esc_html( get_the_excerpt() ); ?></p>
									<?php endif; ?>
									<?php if ( $show_button ) : ?>
										<div class="wp-block-buttons gdi-about-brands--slider-btn">
											<div class="wp-block-button">
												<p class="wp-block-button__link" <?php echo wp_kses_post( $btn_styles ); ?>><a href="<?php echo esc_url( get_permalink() ); ?>"><?php echo esc_html( $button_text ); ?></a></p>
											</div>
										</div>
									<?php endif; ?>
								</div>
							</div>
						</div>
					<?php endwhile; ?>
				</div>
				<?php
				wp_reset_postdata();
			} elseif ( defined( 'REST_REQUEST' ) && REST_REQUEST ) {
				?>
				<p>Press Release not found.</p>
				<?php

			}
			?>
		</div>
		<?php
		$html = ob_get_clean();
		return $html;
	}
}

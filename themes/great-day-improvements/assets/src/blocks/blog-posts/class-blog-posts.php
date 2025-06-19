<?php
/**
 * Registers the great-day-improvements/blog-posts block.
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
use WP_Query;

/**
 *  Class for the great-day-improvements/blog-posts block.
 */
class Blog_Posts extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'blog-posts';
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
				'layout'            => '',
				'orderBy'           => 'date_desc',
				'postLimit'         => 3,
				'heading'           => '',
				'bgcolor'           => '',
				'showHeading'       => true,
				'headingColor'      => '',
				'htmlAnchor'        => '',
				'titleColor'        => '',
				'descColor'         => '',
			)
		);
		
		$layout             = isset( $attributes['layout'] ) ? $attributes['layout'] : 'multi-post';
		$heading            = isset( $attributes['heading'] ) ? $attributes['heading'] : '';
		$bg_color           = isset( $attributes['bgColor'] ) ? $attributes['bgColor'] : '';
		$show_heading       = isset( $attributes['showHeading'] ) ? $attributes['showHeading'] : true;
		$is_related_post    = isset( $attributes['isRelatedPost'] ) ? $attributes['isRelatedPost'] : false;
		$html_anchor        = isset( $attributes['htmlAnchor'] ) ? $attributes['htmlAnchor'] : '';
		$order_by           = isset( $attributes['orderBy'] ) ? $attributes['orderBy'] : 'date_desc';
		$post_limit         = isset( $attributes['postLimit'] ) ? $attributes['postLimit'] : 3;
		$selected_post      = isset( $attributes['selectedPost'] ) ? $attributes['selectedPost'] : '';
		$exclude_posts      = isset( $attributes['excludePosts'] ) ? explode( ',', $attributes['excludePosts'] ) : '';
		$is_query           = false;
		$final_post_ids     = array();

		if ( 'single-post' === $layout && ( empty( $selected_post ) || empty( $selected_post['value'] ) ) ) {
			$is_query   = true;
			$post_limit = 1;
		} else if ( 'single-post' === $layout && ! empty( $selected_post ) && ! empty( $selected_post['value'] ) ) {
			$final_post_ids[] = $selected_post['value'];
		}

		if ( 'multi-post' === $layout || $is_query ) {
			
			$final_post_limit = $post_limit;
			$tax_query        = array( 'relation' => 'AND' );

			if ( $is_related_post && 'multi-post' === $layout ) {
				$current_post_id = get_the_ID();
				$related_terms   = wp_get_post_terms( $current_post_id, 'category' );
				if ( $related_terms && ! is_wp_error( $related_terms ) ) {
					$term_ids = wp_list_pluck( $related_terms, 'term_id' );
					$tax_query[] = array(
						'taxonomy' => 'category',
						'field'    => 'term_id',
						'terms'    => $term_ids,
					);
				}
				if ( ! empty( $exclude_posts ) && is_array( $exclude_posts ) ) {
					$exclude_posts[] = $current_post_id;
				} else {
					$exclude_posts = array( $current_post_id );
				}
			}

			if ( ! empty( $exclude_posts ) && is_array( $exclude_posts ) && 'multi-post' === $layout ) {
				$final_post_limit = $post_limit + count( $exclude_posts );
			}

			$args = array(
				'post_type'      => 'post',
				'posts_per_page' => $final_post_limit,
				'post_status'    => 'publish',
				'fields'         => 'ids',
				'no_found_rows'  => true,
			);

			
			if ( isset( $attributes['service'] ) && ! empty( $attributes['service']['value'] ) ) {
				$tax_query[] = array(
					'taxonomy' => 'service-type',
					'field'    => 'term_id',
					'terms'    => $attributes['service']['value'],
				);
			}
			if ( isset( $attributes['location'] ) && ! empty( $attributes['location']['value'] ) ) {
				$tax_query[] = array(
					'taxonomy' => 'locations',
					'field'    => 'term_id',
					'terms'    => $attributes['location']['value'],
				);
			}
			if ( isset( $attributes['category'] ) && ! empty( $attributes['category']['value'] ) ) {
				$tax_query[] = array(
					'taxonomy' => 'category',
					'field'    => 'term_id',
					'terms'    => $attributes['category']['value'],
				);
			}
			if ( count( $tax_query ) > 1 ) {
				$args['tax_query'] = $tax_query; //phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query
			} else {
				$args['update_post_term_cache'] = false;
			}

			if ( isset( $attributes['brand'] ) && ! empty( $attributes['brand']['value'] ) ) {
				$args['meta_query'] = array( //phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
					array(
						'key'     => 'associated_brands',
						'value'   => '"' . $attributes['brand']['value'] . '"',
						'compare' => 'LIKE',
					),
				);
			} else {
				$args['update_post_meta_cache'] = false;
			}

			if ( 'date_asc' === $order_by ) {
				$args['order']   = 'ASC';
				$args['orderby'] = 'date';
			} elseif ( 'title_asc' === $order_by ) {
				$args['order']   = 'ASC';
				$args['orderby'] = 'title';
			} elseif ( 'title_desc' === $order_by ) {
				$args['order']   = 'DESC';
				$args['orderby'] = 'title';
			} else {
				$args['order']   = 'DESC';
				$args['orderby'] = 'date';
			}

			$query_result = new \WP_Query( $args );

			if ( is_array( $query_result->posts ) && count( $query_result->posts ) > 0 ) {
				
				$cnt = 1;
				
				foreach ( $query_result->posts as $current_post_id ) {
					if ( $cnt > $post_limit ) {
						break;
					}
					if ( ! empty( $exclude_posts ) && is_array( $exclude_posts ) && in_array( $current_post_id, $exclude_posts, true ) ) {
						continue;
					}
					$final_post_ids[] = $current_post_id;
					$cnt++;
				}
			}
		}

		$html           = '';
		$bg_class       = '';
		$layout_class   = '';
		$block_style    = array();
		$heading_styles = '';
		$title_styles   = '';
		$desc_styles    = '';
		
		if ( isset( $attributes['headingColor'] ) && ! empty( $attributes['headingColor'] ) ) {
			$heading_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['headingColor'] ) ) . '"';
		}
		if ( isset( $attributes['titleColor'] ) && ! empty( $attributes['titleColor'] ) ) {
			$title_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['titleColor'] ) ) . '"';
		}
		if ( isset( $attributes['descColor'] ) && ! empty( $attributes['descColor'] ) ) {
			$desc_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['descColor'] ) ) . '"';
		}

		if ( ! empty( $bg_color ) ) {
			$block_style['background-color'] = $bg_color;
			$bg_class                        = 'has_bg_color ';
		}

		// Add layout class.
		if ( '' !== $layout ) {
			$layout_class = 'wrapper-' . $layout;
		}

		// Wrapper classes.
		$classes = 'blog-post-wrapper ' . $bg_class . $layout_class;


		$wrapper_attributes = get_block_wrapper_attributes(
			array(
				'class' => $classes,
				'id'    => $html_anchor,
				'style' => $this->get_style_object( $block_style ),
			)
		);
		

		if ( is_array( $final_post_ids ) && count( $final_post_ids ) > 0 ) {

			ob_start();
			?>
			<div <?php echo wp_kses_post( $wrapper_attributes ); ?>>
				<div class="container">
					<?php if ( ! empty( $heading ) && $show_heading && 'multi-post' === $layout ) : ?>
						<div class="post-list__detail-heading">
							<h2 <?php echo wp_kses_post( $heading_styles ); ?>><?php echo wp_kses_post( $heading ); ?></h2>
						</div>
					<?php endif; ?>
					<div class="post-list__main">
						<?php
						if ( 'single-post' === $layout ) {
							$post_link = get_permalink( $final_post_ids[0] );
							?>
							<div class="single-post-details">
								<h2 <?php echo wp_kses_post( $title_styles ); ?>><a href="<?php echo esc_url( $post_link ); ?>"><?php echo esc_html( get_the_title( $final_post_ids[0] ) ); ?></a></h2>
								<p <?php echo wp_kses_post( $desc_styles ); ?>><?php echo esc_html( get_the_excerpt( $final_post_ids[0] ) ); ?></p>
								<?php if ( has_post_thumbnail( $final_post_ids[0] ) ) : ?>
									<a href="<?php echo esc_url( $post_link ); ?>"><?php echo wp_kses_post( get_the_post_thumbnail( $final_post_ids[0], 'full' ) ); ?></a>
								<?php endif; ?>
							</div>
							<?php
						} else {
							$placeholder_img = GREAT_DAY_IMPROVEMENTS_SRC_IMG_URI . '/placeholder.png';
							?>
							<div class="post-list__items">
								<?php
								foreach ( $final_post_ids as $current_post_id ) {
									$post_link = get_permalink( $current_post_id );
									?>
									<div class="post-list__item">
										<div class="post-list__image">
											<a href="<?php echo esc_url( $post_link ); ?>">
												<?php if ( has_post_thumbnail( $current_post_id ) ) : ?>
													<?php echo wp_kses_post( get_the_post_thumbnail( $current_post_id ) ); ?>
												<?php else: ?>
													<img src="<?php echo esc_url( $placeholder_img ); ?>" alt="<?php echo esc_attr( get_the_title( $current_post_id ) ); ?>" />
												<?php endif; ?>
											</a>
										</div>
										<div class="post-list__content">
											<h3 class="post-list__content__heading" <?php echo wp_kses_post( $title_styles ); ?>>
												<a href="<?php echo esc_url( $post_link ); ?>"><?php echo esc_html( get_the_title( $current_post_id ) ); ?></a>
											</h3>
											<p <?php echo wp_kses_post( $desc_styles ); ?>><?php echo esc_html( get_the_excerpt( $current_post_id ) ); ?></p>
										</div>
									</div>
									<?php
								}
								?>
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

<?php
/**
 * Registers the great-day-improvements/popular-posts block.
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
 *  Class for the great-day-improvements/popular-posts block.
 */
class Popular_Posts extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'popular-posts';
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
				'limit'   => 4,
				'heading' => ''
				
			)
		);
		
		$limit    = isset( $attributes['limit'] ) ? $attributes['limit'] : 4;
		$heading  = isset( $attributes['heading'] ) ? $attributes['heading'] : '';
		
		$html           = '';
		$heading_styles = '';
		$title_styles   = '';
		$block_style    = array();
		
		if ( isset( $attributes['headingColor'] ) && ! empty( $attributes['headingColor'] ) ) {
			$heading_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['headingColor'] ) ) . '"';
		}
		if ( isset( $attributes['titleColor'] ) && ! empty( $attributes['titleColor'] ) ) {
			$title_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['titleColor'] ) ) . '"';
		}
		if ( isset( $attributes['borderColor'] ) && ! empty( $attributes['borderColor'] ) ) {
			$block_style['border-color'] = $attributes['borderColor'];
		}

		// Wrapper classes.
		$classes            = 'popular-post-wrapper';
		$wrapper_attributes = get_block_wrapper_attributes(
			array(
				'class' => $classes,
				'style' => $this->get_style_object( $block_style ),
			)
		);

		$cache_key     = 'popular-posts-' . $limit;
		$popular_posts = get_transient( $cache_key );
		if ( false === $popular_posts ) {
			$popular_posts = $this->get_popular_post( 30, $limit );
			if ( is_array( $popular_posts ) && count( $popular_posts ) > 0 ) {
				set_transient( $cache_key, $popular_posts, 2 * HOUR_IN_SECONDS );
			}
		}
		if ( ( is_array( $popular_posts ) && 0 === count( $popular_posts ) ) || empty( $popular_posts ) ) {
			$random_cache_key = 'random-posts-' . $limit;
			$popular_posts    = get_transient( $random_cache_key );
			if ( false === $popular_posts ) {
				$query_args = array(
					'post_type'              => 'post',
					'posts_per_page'         => $limit,
					'orderby'                => 'rand', //phpcs:ignore WordPressVIPMinimum.Performance.OrderByRand.orderby_orderby
					'post_status'            => 'publish',
					'no_found_rows'          => true,
					'update_post_term_cache' => false,
					'update_post_meta_cache' => false,
					'fields'                 => 'ids',
				);
				$query_result = new \WP_Query( $query_args );
				$popular_posts = $query_result->posts;
				if ( is_array( $popular_posts ) && count( $popular_posts ) > 0 ) {
					set_transient( $random_cache_key, $popular_posts, 2 * HOUR_IN_SECONDS );
				}
			}
		}

		ob_start();
		?>
		<div <?php echo wp_kses_post( $wrapper_attributes ); ?>>
			<?php
			if ( is_array( $popular_posts ) && count( $popular_posts ) > 0 ) {
				?>
				<div class="popular-post__main">
					<?php if ( ! empty( $heading ) ) : ?>
						<div class="popular-post__heading">
							<h2 <?php echo wp_kses_post( $heading_styles ); ?>><?php echo esc_html( $heading ); ?></h2>
						</div>
					<?php endif; ?>
					<?php
					foreach ( $popular_posts as $current_post_id ) {
						$post_link = get_permalink( $current_post_id );
						?>
						<div class="popular-post__item">
							<?php if ( has_post_thumbnail( $current_post_id ) ) : ?>
								<div class="popular-post__item__thumbnail">
									<a href="<?php echo esc_url( $post_link ); ?>">										
										<?php echo wp_kses_post( get_the_post_thumbnail( $current_post_id, 'thumbnail' ) ); ?>
									</a>
								</div>
							<?php endif; ?>
							<div class="popular-post__item__content">
								<h3 <?php echo wp_kses_post( $title_styles ); ?>>
									<a href="<?php echo esc_url( $post_link ); ?>"><?php echo esc_html( get_the_title( $current_post_id ) ); ?></a>
								</h3>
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
		<?php
		$html = ob_get_clean();

		return $html;
	}
	
	/**
	 * Retrieves the most popular posts based on view counts within a specified number of days.
	 *
	 * @param int $days  Optional. The number of days to look back for popular posts. Default is 30.
	 * @param int $limit Optional. The maximum number of popular posts to retrieve. Default is 10.
	 *
	 * @return array An array of post IDs representing the most popular posts.
	 */
	public function get_popular_post( $days = 30, $limit = 10 ) {
		
		$counter = 0;
		$types   = array( 'post' );
		$posts   = array();

		if ( ! function_exists( 'stats_get_from_restapi' ) ) {
			return array();
		}

		$post_view_posts = stats_get_from_restapi( array(), 'top-posts?max=30&summarize=1&num=' . intval( $days ) );

		if ( ! isset( $post_view_posts->summary ) || empty( $post_view_posts->summary->postviews ) ) {
			return array();
		}

		$post_view_ids = array_filter( wp_list_pluck( $post_view_posts->summary->postviews, 'id' ) );

		if ( ! $post_view_ids ) {
			return array();
		}

		foreach ( (array) $post_view_ids as $post_id ) {
			
			$post = get_post( $post_id );

			if ( ! $post ) {
				continue;
			}

			/**
			 * Attachment pages use the 'inherit' post status by default.
			 * To be able to remove attachment pages from private and password protect posts,
			 * we need to replace their post status by the parent post' status.
			 */
			if ( 'inherit' === $post->post_status && 'attachment' === $post->post_type ) {
				$post->post_status = get_post_status( $post_id );
			}

			// hide private and password protected posts.
			if ( 'publish' !== $post->post_status || ! empty( $post->post_password ) ) {
				continue;
			}

			// Filter by chosen Post Types.
			if ( ! in_array( $post->post_type, $types, true ) ) {
				continue;
			}

			$posts[] = $post_id;
			$counter++;

			if ( $counter === (int) $limit ) {
				break; // only need to load and show x number of likes.
			}
		}
		return $posts;
	}
}

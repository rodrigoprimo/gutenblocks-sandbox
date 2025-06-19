<?php
/**
 * Registers the great-day-improvements/popular-guides block.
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
 *  Class for the great-day-improvements/popular-guides block.
 */
class Popular_Guides extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'popular-guides';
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
				'heading'        => '',
				'postLimit'      => '',
				'orderBy'        => '',
				'showHeading'    => true,
				'sectionBgColor' => '',
				'headingColor'   => '',
				'cardBgColor'    => '',
				'titleColor'     => '',
				'labelBgColor'   => '',
				'labelColor'     => '',
				'linkIconColor' => '',
			)
		);

		$heading_styles = '';
		$card_styles    = '';
		$title_styles   = '';
		$label_styles   = '';

		if ( isset( $attributes['headingColor'] ) && ! empty( $attributes['headingColor'] ) ) {
			$heading_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['headingColor'] ) ) . '"';
		}
		if ( isset( $attributes['cardBgColor'] ) && ! empty( $attributes['cardBgColor'] ) ) {
			$card_styles = 'style="' . $this->get_style_string( array( 'background-color' => $attributes['cardBgColor'] ) ) . '"';
		}
		if ( isset( $attributes['titleColor'] ) && ! empty( $attributes['titleColor'] ) ) {
			$title_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['titleColor'] ) ) . '"';
		}
		$label_styles_details = array();
		if ( isset( $attributes['labelBgColor'] ) && ! empty( $attributes['labelBgColor'] ) ) {
			$label_styles_details['background-color'] = $attributes['labelBgColor'];
		}
		if ( isset( $attributes['labelColor'] ) && ! empty( $attributes['labelColor'] ) ) {
			$label_styles_details['color'] = $attributes['labelColor'];
		}
		if ( count( $label_styles_details ) > 0 ) {
			$label_styles = 'style="' . $this->get_style_string( $label_styles_details ) . '"';
		}

		$post_limit               = isset( $attributes['postLimit'] ) ? $attributes['postLimit'] : 3;
		$order_by                 = isset( $attributes['orderBy'] ) ? $attributes['orderBy'] : 'date_desc';
		$heading                  = isset( $attributes['heading'] ) ? $attributes['heading'] : '';
		$show_heading             = isset( $attributes['showHeading'] ) ? $attributes['showHeading'] : true;
		$section_background_color = isset( $attributes['sectionBgColor'] ) && ! empty( $attributes['sectionBgColor'] ) ? $attributes['sectionBgColor'] : '';
		$link_icon_color    = isset( $attributes['linkIconColor'] ) ? $attributes['linkIconColor'] : '';

		$bg_class = '';
		$styles   = array();
		if ( $section_background_color ) {
			$bg_class = 'has_bg_color';
			$styles['background-color'] = $section_background_color;
		}
		$styles['--popular-guides-link-icons-color'] = $link_icon_color ? $link_icon_color : 'var(--wp--preset--color--orange)';
		
		$classes          = 'popular-guide-section ' . $bg_class;
		$block_attributes = array(
			'class' => esc_attr( $classes ),
			'style' => $this->get_style_string( $styles ),
		);

		$query_args = array(
			'post_type'              => 'guides',
			'posts_per_page'         => $post_limit,
			'post_status'            => 'publish',
			'no_found_rows'          => true,
			'update_post_term_cache' => false,
			'update_post_meta_cache' => false,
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
		
		if ( isset( $attributes['brand']['value'] ) && ! empty( $attributes['brand']['value'] ) ) {
			$query_args['meta_query'] = array( //phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
				'relation' => 'AND',
				array(
					'key'     => 'associated_brands',
					'value'   => '"' . $attributes['brand']['value'] . '"',
					'compare' => 'LIKE',
				),
			);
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
		} elseif ( 'random' === $order_by ) {
			$query_args['orderby'] = 'rand'; //phpcs:ignore WordPressVIPMinimum.Performance.OrderByRand.orderby_orderby
		} else {
			$query_args['order']   = 'DESC';
			$query_args['orderby'] = 'date';
		}

		$query_results = new \WP_Query( $query_args );

		ob_start();
		?>

		<div <?php echo wp_kses_post( get_block_wrapper_attributes( $block_attributes ) ); ?>>
			<?php
			if ( $query_results->have_posts() ) {
				?>
				<div class="popular-guide-section__inner">
					<div class="container">
						<?php if ( $heading && $show_heading ) : ?>
							<div class='popular-guide-section-top'>
								<h2 class="section-heading" <?php echo wp_kses_post( $heading_styles ); ?>><?php echo esc_html( $heading ); ?></h2>
							</div>
						<?php endif; ?>
						<div class='popular-guide-section-bottom__wrapper'>
							<div class='popular-guide-section-bottom__column-wrapper'>
								<?php
								while ( $query_results->have_posts() ) :
									$query_results->the_post();

									$topic_terms = get_the_terms( get_the_ID(), 'topic' );
									?>
									<div class='popular-guide-section-bottom__column' <?php echo wp_kses_post( $card_styles ); ?>>
										<?php if ( $topic_terms && ! is_wp_error( $topic_terms ) && isset( $topic_terms[0] ) ) : ?>
											<span class='popular-guide-tag' <?php echo wp_kses_post( $label_styles ); ?>><?php echo esc_html( $topic_terms[0]->name ); ?></span>
										<?php endif; ?>
										<h3 class='popular-guide-title arrow-link' <?php echo wp_kses_post( $title_styles ); ?>><a href='<?php the_permalink(); ?>'><?php the_title(); ?></a></h3>
									</div>
									<?php
								endwhile;
								?>
							</div>
						</div>
					</div>
				</div>
				<?php
				wp_reset_postdata();
			} elseif ( defined( 'REST_REQUEST' ) && REST_REQUEST ) {
				?>
				<p>Guides not found.</p>
				<?php

			}
			?>
		</div>

		<?php
		$html = ob_get_clean();
		return $html;

	}
}

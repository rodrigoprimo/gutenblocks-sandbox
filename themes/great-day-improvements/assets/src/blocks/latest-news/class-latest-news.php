<?php
/**
 * Registers the great-day-improvements/latest-news block.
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
 * Latest_News class.
 */
class Latest_News extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'latest-news';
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
				'heading'        => '',
				'btnText'        => '',
				'showHeading'    => '',
				'showBtn'        => '',
				'bgColor'        => '',
				'headingColor'   => '',
				'linkColor'      => '',
				'titleColor'     => '',
				'dateColor'      => '',
				'separatorColor' => '',
				'htmlAnchor'     => '',
				'linkIconColor' => ''
			)
		);
		$order_by                = isset( $attributes['orderBy'] ) ? $attributes['orderBy'] : 'date_desc';
		$layout                  = isset( $attributes['layout'] ) ? $attributes['layout'] : 'listing-layout';
		$heading                 = isset( $attributes['heading'] ) && ! empty( $attributes['heading'] ) ? $attributes['heading'] : '';
		$btn_text                = isset( $attributes['btnText'] ) && ! empty( $attributes['btnText'] ) ? $attributes['btnText'] : '';
		$show_heading            = isset( $attributes['showHeading'] ) ? $attributes['showHeading'] : true;
		$show_btn                = isset( $attributes['showBtn'] ) ? $attributes['showBtn'] : true;
		$bg_color                = isset( $attributes['bgColor'] ) && ! empty( $attributes['bgColor'] ) ? $attributes['bgColor'] : '';
		$separator_color         = isset( $attributes['separatorColor'] ) && ! empty( $attributes['separatorColor'] ) ? $attributes['separatorColor'] : '';
		$post_limit              = isset( $attributes['postLimit'] ) ? $attributes['postLimit'] : 5;
		$html_anchor             = isset( $attributes['htmlAnchor'] ) ? $attributes['htmlAnchor'] : '';
		$link_icon_color    = isset( $attributes['linkIconColor'] ) ? $attributes['linkIconColor'] : '';

		$default_separator_color = '';

		if ( empty( $separator_color ) ) {
			$default_separator_color = 'listing-layout' === $layout ? '#747474' : '#A4A4A4';
		}
		$bg_class = '';
		$styles = array();
		if($bg_color){
			$bg_class = 'has_bg_color';
			$styles['background-color'] = wp_kses_post( $bg_color );
		}

		$styles['--title-separator-color'] = $separator_color ? $separator_color : $default_separator_color;
		$styles['--latest-news-link-icon-color'] = $link_icon_color ? $link_icon_color : 'var(--wp--preset--color--orange)';

		$classes = 'latest-news-section ' . $bg_class . ' ' . $layout;

		$block_attributes = array(
			'id'    => $html_anchor,
			'class' => esc_attr( $classes ),
			'style' => $this->get_style_string( $styles ),
		);

		$heading_styles = '';
		$link_styles    = '';
		$title_styles   = '';
		$date_styles     = '';
		if ( isset( $attributes['headingColor'] ) && ! empty( $attributes['headingColor'] ) ) {
			$heading_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['headingColor'] ) ) . '"';
		}
		if ( isset( $attributes['linkColor'] ) && ! empty( $attributes['linkColor'] ) ) {
			$link_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['linkColor'] ) ) . '"';
		}
		if ( isset( $attributes['titleColor'] ) && ! empty( $attributes['titleColor'] ) ) {
			$title_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['titleColor'] ) ) . '"';
		}
		if ( isset( $attributes['dateColor'] ) && ! empty( $attributes['dateColor'] ) ) {
			$date_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['dateColor'] ) ) . '"';
		}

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
		if ( isset( $attributes['excludeSticky'] ) && $attributes['excludeSticky'] ) {
			$meta_query[] = array(
				'key'     => 'is_sticky',
				'value'   => '1',
				'compare' => '!=',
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
		<div <?php echo wp_kses_post( get_block_wrapper_attributes( $block_attributes ) ); ?>>
			<div class="latest-news-section-inner">
				<div class="container">
					<?php if ( ! defined( 'REST_REQUEST' ) && ( ( $show_heading && $heading ) || ( $show_btn && $btn_text ) ) ) : ?>
						<div class='section-top'>
							<?php if ( $show_heading && $heading ) : ?>
								<h2 class="section-heading" <?php echo wp_kses_post( $heading_styles ); ?>><?php echo wp_kses_post( $heading ); ?></h2>
							<?php endif; ?>
							<?php if ( 'listing-layout' === $layout && $show_btn && $btn_text ) : ?>
								<p class="arrow-link" <?php echo wp_kses_post( $link_styles ); ?>><?php echo wp_kses_post( $btn_text ); ?></p>
							<?php endif; ?>
						</div>
					<?php endif; ?>
					<?php if ( $query_results->have_posts() ) : ?>
						<div class='news-listing'>
							<?php
							while ( $query_results->have_posts() ) :
								$query_results->the_post();
								?>
								<div class='news'>
									<?php if ( 'column-layout' === $layout ) : ?>
										<p class='date' <?php echo wp_kses_post( $date_styles ); ?>><?php echo esc_html( get_the_date( 'm/d/y') ); ?></p>	
									<?php endif; ?>
									<p class='title' <?php echo wp_kses_post( $title_styles ); ?>><a href='<?php the_permalink(); ?>'><?php the_title(); ?></a></p>
									<?php if ( 'listing-layout' === $layout ) : ?>
										<p class='date' <?php echo wp_kses_post( $date_styles ); ?>><?php echo esc_html( get_the_date() ); ?></p>
									<?php endif; ?>
									<?php if ( 'column-layout' === $layout && $show_btn ) : ?>
										<p class="arrow-link" <?php echo wp_kses_post( $link_styles ); ?>>
											<a href="<?php the_permalink(); ?>">
												<?php echo esc_attr( isset( $attributes['linkText'] ) && ! empty( $attributes['linkText'] ) ? $attributes['linkText'] : 'Read full press statement' ) ?>
											</a>
										</p>
									<?php endif; ?>
								</div>
							<?php endwhile; ?>
						</div>
						<?php
						wp_reset_postdata();
					endif;
					?>
				</div>
			</div>
		</div>

		<?php
		$html = ob_get_clean();
		return $html;
	}
}

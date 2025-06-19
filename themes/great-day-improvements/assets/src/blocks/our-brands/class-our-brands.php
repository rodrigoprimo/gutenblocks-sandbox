<?php
/**
 * Registers the great-day-improvements/our-brands block.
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
class Our_Brands extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'our-brands';
		$this->setup_hooks();
	}

	public function setup_hooks() {
		add_action( 'enqueue_block_editor_assets', array( $this, 'enqueue_editor_assets' ) );
	}

	public function enqueue_editor_assets() {
		wp_enqueue_script( 'gdi-slick-script', GREAT_DAY_IMPROVEMENTS_LIBRARY_URI . '/js/slick.min.js', array( 'jquery' ), '1.8.1', true );
		wp_enqueue_style( 'gdi-slick-style', GREAT_DAY_IMPROVEMENTS_LIBRARY_URI . '/css/slick.min.css', array(), '1.8.1', 'all' );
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
				'heading'         => '',
				'postLimit'       => '',
				'orderBy'         => '',
				'heading'         => '',
				'showHeading'     => true,
				'showBtn'         => '',
				'bgColor'         => '',
				'headingColor'    => '',
				'titleColor'      => '',
				'descColor'       => '',
				'btnBgColor'      => '',
				'btnTxtColor'     => '',
				'iconColor'       => '',
				'autoPlay'        => true,
				'arrowVisibility' => true,
				'dotsVisibility'  => true,
			)
		);

		$heading_styles = '';
		$title_styles   = '';
		$desc_styles    = '';
		$btn_styles     = '';
		if ( isset( $attributes['headingColor'] ) && ! empty( $attributes['headingColor'] ) ) {
			$heading_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['headingColor'] ) ) . '"';
		}
		if ( isset( $attributes['titleColor'] ) && ! empty( $attributes['titleColor'] ) ) {
			$title_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['titleColor'] ) ) . '"';
		}
		if ( isset( $attributes['descColor'] ) && ! empty( $attributes['descColor'] ) ) {
			$desc_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['descColor'] ) ) . '"';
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

		$post_limit   = isset( $attributes['postLimit'] ) ? $attributes['postLimit'] : 15;
		$bg_color     = isset( $attributes['bgColor'] ) && ! empty( $attributes['bgColor'] ) ? $attributes['bgColor'] : '';
		$order_by     = isset( $attributes['orderBy'] ) ? $attributes['orderBy'] : 'date_desc';
		$heading      = isset( $attributes['heading'] ) ? $attributes['heading'] : '';
		$show_heading = isset( $attributes['showHeading'] ) ? $attributes['showHeading'] : true;
		$show_btn     = isset( $attributes['showBtn'] ) ? $attributes['showBtn'] : true;
		$auto_play    = isset( $attributes['autoPlay'] ) ? $attributes['autoPlay'] : true;
		$arrow_vis    = isset( $attributes['arrowVisibility'] ) ? $attributes['arrowVisibility'] : true;
		$dots_vis     = isset( $attributes['dotsVisibility'] ) ? $attributes['dotsVisibility'] : true;
		$icons_color     = isset( $attributes['iconColor'] ) && ! empty( $attributes['iconColor'] ) ? $attributes['iconColor'] : '';

		$bg_class = '';
		$styles   = array();
		if ( $bg_color ) {
			$bg_class                   = 'has_bg_color';
			$styles['background-color'] = $bg_color;
		}

		$styles['--our-brands-slider-icons-color'] = $icons_color ? $icons_color : 'var(--wp--preset--color--black)';

		$classes          = 'gdi-about-brands--slider ' . $bg_class;
		$block_attributes = array(
			'class' => esc_attr( $classes ),
			'style' => $this->get_style_string( $styles ),
		);

		$query_args = array(
			'post_type'              => 'brands',
			'posts_per_page'         => $post_limit,
			'post_status'            => 'publish',
			'no_found_rows'          => true,
			'update_post_term_cache' => false,
			'update_post_meta_cache' => false,
		);

		if ( 'date_asc' === $order_by ) {
			$query_args['order']   = 'ASC';
			$query_args['orderby'] = 'date';
		} elseif ( 'title_asc' === $order_by ) {
			$query_args['order']   = 'ASC';
			$query_args['orderby'] = 'title';
		} elseif ( 'title_desc' === $order_by ) {
			$query_args['order']   = 'DESC';
			$query_args['orderby'] = 'title';
		} elseif ( 'menu_order' === $order_by ) {
			$query_args['order']   = 'ASC';
			$query_args['orderby'] = 'menu_order';
		} else {
			$query_args['order']   = 'DESC';
			$query_args['orderby'] = 'date';
		}

		$query_results = new \WP_Query( $query_args );
		ob_start();
		?>
		<div <?php echo wp_kses_post( get_block_wrapper_attributes( $block_attributes ) ); ?> data-auto="<?php echo esc_attr( $auto_play ); ?>" data-arrow="<?php echo esc_attr( $arrow_vis ); ?>" data-dots="<?php echo esc_attr( $dots_vis ); ?>" id="brands">
			<?php
			if ( $query_results->have_posts() ) {
				?>
				<div class="container">
					<?php if ( ! empty( $heading ) && $show_heading ) : ?>
						<h2 <?php echo wp_kses_post( $heading_styles ); ?> class="section-heading"><?php echo esc_html( $heading ); ?></h2>
					<?php endif; ?>
					<div class="gdi-about-brands--slider__wrapper">
						<?php
						while ( $query_results->have_posts() ) :
							$query_results->the_post();

							$brand_id        = get_the_ID();
							$brand_logo      = function_exists( 'get_field' ) ? get_field( 'dark_white_brand_logo', $brand_id ) : '';
							$brand_url       = function_exists( 'get_field' ) ? get_field( 'brand_url', $brand_id ) : '';
							$link_title      = function_exists( 'get_field' ) ? get_field( 'brand_link_title', $brand_id ) : 'Visit Website';
							$brand_id_anchor = function_exists( 'get_field' ) ? get_field( 'html_anchor', $brand_id ) : '';
							$brand_id_anchor = ! empty( $brand_id_anchor ) ? $brand_id_anchor : 'brands--' . preg_replace('/[^A-Za-z0-9 ]/', '', str_replace(' ', '', get_the_title() ) );
							if( empty( $brand_logo ) ) {
								$brand_logo = get_field( 'brand_logo', $brand_id );
							}
							?>
							<div class="gdi-about-brands--slider__item">
								<div class="gdi-about-brands--slider__left-col" id="<?php echo esc_attr( $brand_id_anchor ); ?>">
									<?php if ( ! empty( $brand_logo ) ) : ?>
										<div class="brand-image">
											<img src="<?php echo esc_url( $brand_logo ); ?>" alt="<?php the_title(); ?>" width="271" height="145" />
										</div>
									<?php endif; ?>
									<p <?php echo wp_kses_post( $desc_styles ); ?>><?php echo esc_html( get_the_excerpt( $brand_id ) ); ?></p>
									<?php if ( ! empty( $show_btn ) ) : ?>
										<div class="wp-block-buttons gdi-about-brands--slider-btn">
											<div class="wp-block-button">
												<p class="wp-block-button__link" <?php echo wp_kses_post( $btn_styles ); ?>><a href="<?php echo esc_url( $brand_url ); ?>" target="_blank"><?php echo esc_html( $link_title ); ?></a></p>
											</div>
										</div>
									<?php endif; ?>
								</div>
								<div class="gdi-about-brands--slider__right-col">
									<div class="gdi-about-brand-slider">
										<?php the_post_thumbnail(); ?>
									</div>
								</div>
							</div>
						<?php endwhile; ?>
					</div>
				</div>
				<?php
				wp_reset_postdata();
			} elseif ( defined( 'REST_REQUEST' ) && REST_REQUEST ) {
				?>
				<p>No brands found.</p>
				<?php

			}
			?>
		</div>
		<?php
		$html = ob_get_clean();
		return $html;
	}
}

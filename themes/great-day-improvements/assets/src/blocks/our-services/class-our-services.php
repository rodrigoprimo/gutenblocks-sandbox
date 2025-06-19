<?php
/**
 * Registers the great-day-improvements/our-services block.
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
 *  Class for the great-day-improvements/our-services block.
 */
class Our_Services extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'our-services';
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
				'mode'              => '',
				'contentType'       => 'services',
				'orderBy'           => '',
				'postLimit'         => 6,
				'enableTitleArrow'  => true,
				'columns'           => 2,
				'heading'           => '',
				'subHeading'        => '',
				'cards'             => array(),
				'bgcolor'           => '',
				'showHeading'       => true,
				'showSubHeading'    => true,
				'headingColor'      => '',
				'subHeadingColor'   => '',
				'headingAlign'      => 'center',
				'subHeadingAlign'   => 'center',
				'htmlAnchor'        => '',
				'linkIconColor' => ''
			)
		);
		$mode               = isset( $attributes['mode'] ) ? $attributes['mode'] : 'dynamic';
		$content_type       = isset( $attributes['contentType'] ) ? $attributes['contentType'] : 'services';
		$layout             = isset( $attributes['layout'] ) ? $attributes['layout'] : 'grid';
		$enable_titleArrow  = isset( $attributes['enableTitleArrow'] ) ? $attributes['enableTitleArrow'] : true;
		$columns            = isset( $attributes['columns'] ) ? $attributes['columns'] : 2;
		$heading            = isset( $attributes['heading'] ) ? $attributes['heading'] : '';
		$sub_heading        = isset( $attributes['subHeading'] ) ? $attributes['subHeading'] : '';
		$cards              = isset( $attributes['cards'] ) ? $attributes['cards'] : array();
		$bg_color           = isset( $attributes['bgColor'] ) ? $attributes['bgColor'] : '';
		$show_heading       = isset( $attributes['showHeading'] ) ? $attributes['showHeading'] : true;
		$show_sub_heading   = isset( $attributes['showSubHeading'] ) ? $attributes['showSubHeading'] : true;
		$html_anchor        = isset( $attributes['htmlAnchor'] ) ? $attributes['htmlAnchor'] : '';
		$link_icon_color    = isset( $attributes['linkIconColor'] ) ? $attributes['linkIconColor'] : '';


		if ( 'dynamic' === $mode ) {
			$order_by   = isset( $attributes['orderBy'] ) ? $attributes['orderBy'] : 'date_desc';
			$post_limit = isset( $attributes['postLimit'] ) ? $attributes['postLimit'] : 6;
			
			$cards = array();
			$args  = array(
				'post_type'              => $content_type,
				'posts_per_page'         => $post_limit,
				'post_status'            => 'publish',
				'fields'                 => 'ids',
				'no_found_rows'          => true,
				'update_post_term_cache' => false,
				'update_post_meta_cache' => false,
			);

			if ( 'date_asc' === $order_by ) {
				$args['order']   = 'ASC';
				$args['orderby'] = 'date';
			} elseif ( 'title_asc' === $order_by ) {
				$args['order']   = 'ASC';
				$args['orderby'] = 'title';
			} elseif ( 'title_desc' === $order_by ) {
				$args['order']   = 'DESC';
				$args['orderby'] = 'title';
			} elseif ( 'menu_order' === $order_by ) {
				$args['order']   = 'ASC';
				$args['orderby'] = 'menu_order';
			} else {
				$args['order']   = 'DESC';
				$args['orderby'] = 'date';
			}
			
			$parent_pages_query = new \WP_Query( $args );
			
			if ( is_array( $parent_pages_query->posts ) && count( $parent_pages_query->posts ) > 0 ) {
				foreach ( $parent_pages_query->posts as $parent_page_id ) {
					$cards[] = array(
						'title'       => '<a href="'. get_the_permalink( $parent_page_id ) .'">' . get_the_title( $parent_page_id ) . '</a>',
						'description' => get_the_excerpt( $parent_page_id ),
						'image'       => array(
							'id' => get_post_thumbnail_id( $parent_page_id ),
						),
					);
				}
			}
		}

		$html                       = '';
		$bg_class                   = '';
		$layout_class               = '';
		$block_style                = array();
		$heading_styles_details     = array();
		$sub_heading_styles_details = array();
		$title_styles               = '';
		$desc_styles                = '';

		// Handle background color and layout-specific default styling.
		if ( $layout === 'grid-with-column' ) {
			$block_style['background-color'] = $bg_color ?: 'var(--wp--preset--color--secondary)';
			$bg_class                        = 'has_bg_color ';
		} elseif ( '' !== $bg_color ) {
			$block_style['background-color'] = $bg_color;
			$bg_class                        = 'has_bg_color ';
		}

		$block_style['--our-services-link-icons-color'] = $link_icon_color ? $link_icon_color : 'var(--wp--preset--color--orange)';

		// Add layout class.
		if ( '' !== $layout ) {
			$layout_class = 'wrapper-layout-' . $layout;
		}

		// Heading styles.
		if ( $layout === 'grid-with-column' ) {
			$heading_styles_details['color'] = isset($attributes['headingColor']) && !empty($attributes['headingColor']) 
				? $attributes['headingColor'] 
				: 'var(--wp--preset--color--white)';
		} elseif ( isset($attributes['headingColor']) && !empty($attributes['headingColor']) ) {
			$heading_styles_details['color'] = $attributes['headingColor'];
		}
		if ( isset( $attributes['headingAlign'] ) && ! empty( $attributes['headingAlign'] ) ) {
			$heading_styles_details['text-align'] = $attributes['headingAlign'];
		}
		if ( count( $heading_styles_details ) > 0 ) {
			$heading_styles = 'style="' . $this->get_style_string( $heading_styles_details ) . '"';
		}

		// Subheading styles.
		if ( $layout === 'grid-with-column' ) {
			$sub_heading_styles_details['color'] = isset($attributes['subHeadingColor']) && !empty($attributes['subHeadingColor']) 
			? $attributes['subHeadingColor'] 
			: 'var(--wp--preset--color--white)';
		} elseif ( isset( $attributes['subHeadingColor'] ) && ! empty( $attributes['subHeadingColor'] ) ) {
			$sub_heading_styles_details['color'] = $attributes['subHeadingColor'];
		}
		if ( isset( $attributes['subHeadingAlign'] ) && ! empty( $attributes['subHeadingAlign'] ) ) {
			$sub_heading_styles_details['text-align'] = $attributes['subHeadingAlign'];
		}
		if ( count( $sub_heading_styles_details ) > 0 ) {
			$sub_heading_styles = 'style="' . $this->get_style_string( $sub_heading_styles_details ) . '"';
		}

		// Title styles.
		if ( $layout === 'grid-with-column' ) {
			$title_color = isset($attributes['titleColor']) && !empty($attributes['titleColor']) 
				? $attributes['titleColor'] 
				: 'var(--wp--preset--color--white)';
		} elseif ( isset($attributes['titleColor']) && !empty($attributes['titleColor']) ) {
			$title_color = $attributes['titleColor'];
		} else {
			$title_color = null;
		}

		$title_styles = $title_color ? 'style="color: ' . $title_color . ';"' : '';


		// Description styles.
		if ( $layout === 'grid-with-column' ) {
			$description_color = isset($attributes['descriptionColor']) && !empty($attributes['descriptionColor']) 
				? $attributes['descriptionColor'] 
				: 'var(--wp--preset--color--white)';
		} elseif ( isset($attributes['descriptionColor']) && !empty($attributes['descriptionColor']) ) {
			$description_color = $attributes['descriptionColor'];
		} else {
			$description_color = null;
		}

		$desc_styles = $description_color ? 'style="color: ' . $description_color . ';"' : '';


		// Service grid main classes.
		$grid_main_class = array(
			'service-grid__inner',
			$layout ? 'layout-' . $layout : '',
			$columns ? 'has-' . $columns . '-columns' : '',
		);

		// Element attributes.
		$grid_attr = array(
			'class' => $this->get_classes( $grid_main_class ),
		);

		// Wrapper classes.
		$classes = 'our-service-grid-wrapper ' . $bg_class . $layout_class;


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
					<?php if ( ! empty( $heading ) && $show_heading ) : ?>
						<div class="service-grid__detail-wrapper">
						<h2 <?php echo wp_kses_post( $heading_styles ); ?>><?php echo wp_kses_post( $heading ); ?></h2>
						</div>
					<?php endif; ?>
					<?php if ( 'grid-with-column' === $layout && ! empty( $sub_heading ) && $show_sub_heading ) : ?>
						<p class="section-sub-heading" <?php echo wp_kses_post( $sub_heading_styles ); ?>><?php echo wp_kses_post( $sub_heading ); ?></p>
					<?php endif; ?>
					<div <?php echo wp_kses_post( $this->get_html_attributes( $grid_attr ) ); ?> >
						<?php
						$placeholder_img = GREAT_DAY_IMPROVEMENTS_SRC_IMG_URI . '/placeholder.png';
						foreach ( $cards as $card ) {
							$image    = $card['image'];
							$image_id = ( isset( $image['id'] ) && '' !== $image['id'] ) ? $image['id'] : '';
							?>
							<div class="service-grid__item">
								<?php
								if ( ! empty( $image_id ) && is_int( $image_id ) ) {
									?>
									<div class="service-grid__image">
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
								} elseif ( 'dynamic' === $mode ) {
									?>
									<div class="service-grid__image">
										<img src="<?php echo esc_url( $placeholder_img ); ?>" alt="<?php echo esc_attr( $card['title'] ); ?>" />
									</div>
									<?php
								}
								?>
								<div class="service-grid__content-box">
									<div class="service-grid__content-box-title">
										<?php
										if ( ! empty( $card['title'] ) ) {
											$title_class = $enable_titleArrow && 'grid' === $layout ? 'service-grid__content-box__heading arrow-icon' : 'service-grid__content-box__heading';
											?>
												<h3 class="<?php echo esc_attr( $title_class ); ?>" <?php echo wp_kses_post( $title_styles ); ?>><?php echo wp_kses_post( $card['title'] ); ?></h3>
											<?php
										}
										?>
									</div>
									<?php 
									if ( ! empty( $card['description'] ) ) {
										?>
										<p <?php echo wp_kses_post( $desc_styles ); ?>><?php echo wp_kses_post( $card['description'] ); ?></p>
										<?php
									}
									?>
								</div>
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

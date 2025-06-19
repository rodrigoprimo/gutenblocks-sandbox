<?php
/**
 * Registers the great-day-improvements/choose-the-great-day-way block.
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
 * Choose_The_Great_Day_Way class.
 */
class Choose_The_Great_Day_Way extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'choose-the-great-day-way';
		$this->setup_hooks();
	}

	public function setup_hooks() {
		add_action( 'rest_api_init', array( $this, 'register_custom_endpoint' ) );
	}

	public function register_custom_endpoint() {
		register_rest_route(
			'great-day-improvements/v1',
			'/get-post-list',
			array(
				'methods'  => 'GET',
				'callback' => array( $this, 'gdi_get_post_list' ),
				'args'     => array(
					'post_type' => array(
						'required' => true,
						'validate_callback' => function ($param) {
							return post_type_exists($param);
						}
					),
					'per_page'  => array(
						'default'           => 10,
						'validate_callback' => function ($param) {
							return is_numeric( $param ) && $param > 0;
						}
					),
					'location'  => array(
						'required' => false,
					),
					'service'   => array(
						'required' => false,
					),
					'brand'     => array(
						'required' => false,
					),
					'search'    => array(
						'required'          => false,
						'sanitize_callback' => 'sanitize_text_field',
					),
				),
			)
		);
	}

	public function gdi_get_post_list( \WP_REST_Request $request ) {

		$post_type = $request->get_param('post_type');
		$per_page  = $request->get_param('per_page');
		$location  = $request->get_param('location');
		$service   = $request->get_param('service');
		$brand     = $request->get_param('brand');
		$search    = $request->get_param('search');
		$per_page  = ! empty( $per_page ) ? $per_page : 10;

		// Build the query arguments.
		$query_args = array(
			'post_type'      => $post_type,
			'posts_per_page' => $per_page,
			'post_status'    => 'publish',
			'fields'         => 'ids',
			'no_found_rows'  => true,
		);
		
		if ( isset( $search ) && ! empty( $search ) ) {
			$query_args['s'] = $search;
		}

		$tax_query_args = array( 'relation' => 'AND' );
		if ( isset( $service ) && ! empty( $service ) ) {
			$tax_query_args[] = array(
				'taxonomy' => 'service-type',
				'terms'    => $service,
			);
		}
		if ( isset( $location ) && ! empty( $location ) ) {
			$tax_query_args[] = array(
				'taxonomy' => 'locations',
				'terms'    => $location,
			);
		}

		if ( count( $tax_query_args ) > 1 ) {
			$query_args['tax_query'] = $tax_query_args; //phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query
		}
		
		if ( isset( $brand ) && ! empty( $brand ) ) {
			$query_args['meta_query'] = array( //phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
				array(
					'key'     => 'associated_brands',
					'value'   => '"' . $brand . '"',
					'compare' => 'LIKE',
				),
			);
		}

		$query       = new \WP_Query( $query_args );
		$final_posts = array();
		if ( is_array( $query->posts ) && count( $query->posts ) > 0 ) {
			foreach ($query->posts as $current_post ) {
				$final_posts[] = array(
					'id'    => $current_post,
					'title' => html_entity_decode( get_the_title( $current_post ) ),
				);
			}
		}
		return new \WP_REST_Response( $final_posts, 200 );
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
				'blockID'         => '',
				'heading'         => '',
				'subHeading'      => '',
				'btnText'         => '',
				'showHeading'     => true,
				'showsubHeading'  => true,
				'showBtn'         => true,
				'headingColor'    => '',
				'subHeadingColor' => '',
				'btnBgColor'      => '',
				'btnTxtColor'     => '',
				'cards'           => array(),
			)
		);

		$block_id      = $attributes['blockID'];
		$heading       = isset( $attributes['heading'] ) && ! empty( $attributes['heading'] ) ? $attributes['heading'] : '';
		$sub_heading   = isset( $attributes['subHeading'] ) && ! empty( $attributes['subHeading'] ) ? $attributes['subHeading'] : '';
		$btn_text      = isset( $attributes['btnText'] ) && ! empty( $attributes['btnText'] ) ? $attributes['btnText'] : '';
		$show_heading  = isset( $attributes['showHeading'] ) ? $attributes['showHeading'] : true;
		$show_desc     = isset( $attributes['showsubHeading'] ) ? $attributes['showsubHeading'] : true;
		$show_btn      = isset( $attributes['showBtn'] ) ? $attributes['showBtn'] : true;
		$post_cards    = isset( $attributes['cards'] ) ? $attributes['cards'] : array();

		$heading_styles = '';
		$desc_styles    = '';
		$btn_styles     = '';
		if ( isset( $attributes['headingColor'] ) && ! empty( $attributes['headingColor'] ) ) {
			$heading_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['headingColor'] ) ) . '"';
		}
		if ( isset( $attributes['subHeadingColor'] ) && ! empty( $attributes['subHeadingColor'] ) ) {
			$desc_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['subHeadingColor'] ) ) . '"';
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

		$classes          = 'choose-the-great-day-way-section';
		$block_attributes = array(
			'id'    => $block_id,
			'class' => esc_attr( $classes ),
		);

		ob_start();
		?>
		<div <?php echo wp_kses_post( get_block_wrapper_attributes( $block_attributes ) ); ?>>
			<div class="choose-the-great-day-way-section-inner">
				<div class="container">
					<?php if ( ( $show_heading && $heading ) || ( $show_desc && $sub_heading ) || ( $show_btn && $btn_text ) ) : ?>
						<div class='section-top'>
							<?php if ( $show_heading && $heading ) : ?>
								<h2 class="section-heading" <?php echo wp_kses_post( $heading_styles ); ?>><?php echo wp_kses_post( $heading ); ?></h2>
							<?php endif; ?>
							<?php if ( $show_desc && $sub_heading ) : ?>
								<p class="sub-heading" <?php echo wp_kses_post( $desc_styles ); ?>><?php echo wp_kses_post( $sub_heading ); ?></p>
							<?php endif; ?>
							<?php if ( $show_btn && $btn_text ) : ?>
								<div class="wp-block-buttons">
									<div class="wp-block-button">
										<p class="wp-block-button__link" <?php echo wp_kses_post( $btn_styles ); ?>><?php echo wp_kses_post( $btn_text ); ?></p>
									</div>
								</div>
							<?php endif; ?>
						</div>
					<?php endif; ?>
					<?php
					if ( is_array( $post_cards ) && count( $post_cards ) > 0 ) {
						?>
						<div class='column-section'>
							<?php
							$placeholder_img = GREAT_DAY_IMPROVEMENTS_SRC_IMG_URI . '/placeholder.png';
							$cnt             = 0;

							foreach( $post_cards as $card ) {
								$card_heading   = isset( $card['heading'] ) && ! empty( $card['heading'] ) ? $card['heading'] : '';
								if ( isset( $card['type'] ) && 'manual' === $card['type'] ) {
									$img_id         = isset( $card['image']['id'] ) ? $card['image']['id'] : '';
									$card_title     = isset( $card['title'] ) && ! empty( $card['title'] ) ? $card['title'] : '';
									$card_excerpt   = isset( $card['description'] ) && ! empty( $card['description'] ) ? $card['description'] : '';
									$card_link_text = isset( $card['linkText'] ) && ! empty( $card['linkText'] ) ? $card['linkText'] : 'View Details';
								} else if ( ( isset( $card['type'] ) && 'dynamic' === $card['type'] ) && ( isset( $card['post']['value'] ) && ! empty( $card['post']['value'] ) ) ) {
									$img_id         = isset( $card['post']['value'] ) ? get_post_thumbnail_id( $card['post']['value'] ) : '';
									$card_title     = get_the_title( $card['post']['value'] );
									$card_excerpt   = get_the_excerpt( $card['post']['value'] );
									$card_link_text = isset( $card['linkText'] ) && ! empty( $card['linkText'] ) ? $card['linkText'] : 'View Details';
								}

								$card_bg_style      = '';
								$card_heading_style = '';
								$card_title_style   = '';
								$card_desc_style    = '';
								$card_link_style    = '';
								$styles             = array();
								if ( isset( $card['bgColor'] ) && ! empty( $card['bgColor'] ) ) {
									$styles['background-color'] = $card['bgColor'];
								}
								if ( isset( $card['headingColor'] ) && ! empty( $card['headingColor'] ) ) {
									$card_heading_style = 'style="' . $this->get_style_string( array( 'color' => $card['headingColor'] ) ) . '"';
								}
								if ( isset( $card['titleColor'] ) && ! empty( $card['titleColor'] ) ) {
									$card_title_style = 'style="' . $this->get_style_string( array( 'color' => $card['titleColor'] ) ) . '"';
								}
								if ( isset( $card['descColor'] ) && ! empty( $card['descColor'] ) ) {
									$card_desc_style = 'style="' . $this->get_style_string( array( 'color' => $card['descColor'] ) ) . '"';
								}
								if ( isset( $card['linkColor'] ) && ! empty( $card['linkColor'] ) ) {
									$card_link_style = 'style="' . $this->get_style_string( array( 'color' => $card['linkColor'] ) ) . '"';
								}
								
								$card_icons_color = isset( $card['linkIconColor'] ) && ! empty( $card['linkIconColor'] ) ? $card['linkIconColor'] : '';								 
								if ( 0 === $cnt ) {									
									$styles['--card-link-icons-color-1'] = $card_icons_color ? $card_icons_color : 'var(--wp--preset--color--black)';
								} else {
									$styles['--card-link-icons-color-2'] = $card_icons_color ? $card_icons_color : 'var(--wp--preset--color--black)';
								}
								$card_attributes = array(
									'style' => $this->get_style_string( $styles ),
								);
						
								$card_attributes = get_block_wrapper_attributes( $card_attributes );
								?>
								<div class='column' <?php echo wp_kses_post( $card_attributes ); ?>>
									<?php if ( ! empty( $card_heading ) ) : ?>
										<h2 <?php echo wp_kses_post( $card_heading_style ); ?>><?php echo wp_kses_post( $card_heading ); ?></h2>
									<?php endif; ?>
									<div class="image-wrap">
									<?php
									if ( $img_id && ! empty( $img_id ) ) {
										$image_html = wp_get_attachment_image(
											$img_id,
											'full',
											false,
											array(
												'decoding' => 'async',
											)
										);
										echo wp_kses_post( $image_html );
									} else {
										?>
										<img src="<?php echo esc_url( $placeholder_img ); ?>" alt="<?php echo esc_attr( $card_heading ); ?>" />
										<?php
									}
									?>	
									</div>								
									<?php if ( 0 === $cnt ) : ?>
										<h3 <?php echo wp_kses_post( $card_title_style ); ?>><?php echo esc_html( $card_title ); ?></h3>
									<?php endif; ?>
									<p <?php echo wp_kses_post( $card_desc_style ); ?>><?php echo wp_kses_post( $card_excerpt ); ?></p>
									<p <?php echo wp_kses_post( $card_link_style ); ?> class='arrow-link'>
										<?php
										if ( isset( $card['type'] ) && 'manual' === $card['type'] ) {
											echo wp_kses_post( $card_link_text );
										} else {
											?>
											<a href='<?php echo esc_url( get_the_permalink( $card['post']['value'] ) ); ?>'><?php echo wp_kses_post( $card_link_text ); ?></a>
											<?php
										}
										?>
									</p>
								</div>
								<?php
								$cnt++;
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
		return $html;
	}
}

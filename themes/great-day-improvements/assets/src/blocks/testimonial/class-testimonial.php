<?php
/**
 * Registers the great-day-improvements/testimonial block.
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
 *  Class for the great-day-improvements/testimonial block.
 */
class Testimonial extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'testimonial';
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
		);
		$attributes = wp_parse_args(
			$attributes,
			array(
				'blockID'    				=> '',
				'heading'    				=> 'Placeholder Heading',
				'showHeading' 				=> '',
				'sourceType' 				=> 'allReviews',
				'headingColor' 				=> '',
				'descriptionColor'		 	=> '',
				'authorColor' 				=> '',
				'authorDescriptionColor' 	=> '',
    			'viewReviewLinkColor' 		=> '',
				'boxBgColor'   				=> '',
				'iconColor'                 => '',
				'reviewsPerPage'			=> 10,
				'slideToShow'				=> 4,
				'ratingRange' 				=> array(),
				'dots'						=> true, 
				'arrows'					=> true, 
				'autoPlay'					=> true, 
				'layout'					=> 'layout-1',
				'linkIconColor' => '', 
			)
		);

		$source_type 		= isset( $attributes['sourceType'] ) ? $attributes['sourceType'] : 'allReviews';
		$reviews_per_page 	= isset( $attributes['reviewsPerPage'] ) ? absint( $attributes['reviewsPerPage'] ) : 10;
		$heading 			= isset( $attributes['heading'] ) ? $attributes['heading'] : 'Placeholder Heading';
		$bg_color 			= isset( $attributes['boxBgColor'] ) ? $attributes['boxBgColor'] : '';
		$heading_color 		= isset( $attributes['headingColor'] ) ? $attributes['headingColor'] : '';
		$description_color 	= isset( $attributes['descriptionColor'] ) ? $attributes['descriptionColor'] : '';
		$author_color 		= isset( $attributes['authorColor'] ) ? $attributes['authorColor'] : '';
		$author_desc_color 	= isset( $attributes['authorDescriptionColor'] ) ? $attributes['authorDescriptionColor'] : '';
		$view_review_color 	= isset( $attributes['viewReviewLinkColor'] ) ? $attributes['viewReviewLinkColor'] : '';
		$rating_range   	= isset( $attributes['ratingRange'] ) ? $attributes['ratingRange'] : array(); 
		$slide_to_show 		= isset( $attributes['slideToShow'] ) ? absint( $attributes['slideToShow'] ) : 4;
		$dots 				= isset( $attributes['dots'] ) ? (bool) $attributes['dots'] : true;
		$arrows 			= isset( $attributes['arrows'] ) ? (bool) $attributes['arrows'] : true;
		$autoplay 			= isset( $attributes['autoPlay'] ) ? (bool) $attributes['autoPlay'] : true;
		$layout 			= isset( $attributes['layout'] ) ? $attributes['layout'] : 'layout-1';
		$icons_color        = isset( $attributes['iconColor'] ) ? $attributes['iconColor'] : '';
		$link_icon_color    = isset( $attributes['linkIconColor'] ) ? $attributes['linkIconColor'] : '';
		
		$bg_class = '';
		$styles = array();
		$styles['--testimonials-slider-icons-color'] = $icons_color ? $icons_color : 'var(--wp--preset--color--black)';
		$styles['--testimonials-slider-link-icons-color'] = $link_icon_color ? $link_icon_color : 'var(--wp--preset--color--orange)';
		if($bg_color){
			$bg_class = 'has_bg_color';
			$styles['background-color'] = $bg_color;
		}

		$classes = 'testimonial-grid-wrapper '. $bg_class . ' ' . $layout;

		$block_attributes = array(
			'class' => esc_attr( $classes ),
			'style' => $this->get_style_string( $styles ),
		);

		$wrapper_attributes = get_block_wrapper_attributes( $block_attributes );

		$headingstyles = $this->get_style_string(
			array(
				'color' => sanitize_hex_color( $heading_color ),
			)
		);

		$descriptionstyles = $this->get_style_string(
			array(
				'color' => sanitize_hex_color( $description_color ),
			)
		);

		$authorstyles = $this->get_style_string(
			array(
				'color' => sanitize_hex_color( $author_color ),
			)
		);

		$author_desc_styles = $this->get_style_string(
			array(
				'color' => sanitize_hex_color( $author_desc_color ),
			)
		);

		$view_review_styles = $this->get_style_string(
			array(
				'color' => sanitize_hex_color( $view_review_color ),
			)
		);

		ob_start();
		?>
		<div <?php echo wp_kses_post( $wrapper_attributes ); ?> data-show="<?php echo esc_attr( $slide_to_show ); ?>" data-auto="<?php echo esc_attr( $autoplay ); ?>" data-arrow="<?php echo esc_attr( $arrows ); ?>" data-dots="<?php echo esc_attr( $dots ); ?>">
			<div class="container">
				<div class="testimonials-slider-inner">
					<div class="testimonials-slider-wrap" id="testimonials-slider-wrap">
						<div class="testimonials-slider-inner-content">
							<div class="testimonials-slider-header">
								<h2 style="<?php echo esc_attr( $headingstyles ); ?>"><?php echo wp_kses_post( $heading ) ?></h2>
							</div>
							<div class="testimonials-slide-section slick-slider">
								<?php
								// Define the WP_Query arguments for fetching testimonials
								$args = array(
									'post_type'      => 'testimonial',
									'posts_per_page' => $reviews_per_page,
									'post_status'    => 'publish',
									'orderby'        => 'meta_value_num',
									'order'          => 'DESC',
									'meta_key'       => 'customer_rating',
								);

								$tax_query = array( 'relation' => 'AND' );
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

								if ( 'guildQuality' === $source_type ) {
									$tax_query[] = array(
										'taxonomy' => 'types', 
										'field'    => 'slug',
										'terms'    => 'guildquality-review', 
									);
								}

								if ( 'internalReview' === $source_type ) {
									$tax_query[] = array(
										'taxonomy' => 'types', 
										'field'    => 'slug',
										'terms'    => 'internal-review', 
									);
								}

								if ( count( $tax_query ) > 1 ) {
									$args['tax_query'] = $tax_query; //phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query
								}

								$meta_query = array( 'relation' => 'AND' );

								if ( isset( $attributes['brand'] ) && ! empty( $attributes['brand']['value'] ) ) {
									$meta_query[] = array(
										'key'     => 'associated_brands',
										'value'   => ':"' . esc_sql( $attributes['brand']['value'] ) . '"',
										'compare' => 'LIKE',
									);
							
								}

								if ( is_array( $rating_range ) && ! empty( $rating_range ) && count( $rating_range ) === 2 ) {
									$meta_query[] = array(
										'key'     => 'customer_rating',
										'value'   => $rating_range,
										'compare' => 'BETWEEN',
									);
								}

								if ( count( $meta_query ) > 1 ) {
									$args['meta_query'] = $meta_query; //phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
								}

								// Run the WP_Query to get the testimonials
								$testimonial_query = new \WP_Query( $args );

								// Check if any testimonials were returned by the query
								if ( $testimonial_query->have_posts() ) {
									// Loop through each testimonial post
									while ( $testimonial_query->have_posts() ) :
										$testimonial_query->the_post();

										// Fetch the ACF fields for each testimonial
										$customer_name      = get_field( 'customer_name' );
										$customer_photo     = get_field( 'customer_photo' );
										$customer_location  = get_field( 'customer_location' );
										$customer_review    = get_field( 'customer_testimonial' );
										$customer_rating    = get_field( 'customer_rating' );
										$review_date        = get_field( 'customer_review_date' );
										if( empty( $customer_name ) ){
											$customer_name      = get_the_title();
										}
										if( empty( $customer_photo ) ) {
											$customer_photo = GREAT_DAY_IMPROVEMENTS_LIBRARY_URI . '/img/user-placeholder.jpg';
										}
										?>
										<div class="testimonials-slider-item">
											<div class="testimonials-slider-content">
												<?php if( 'layout-1' === $layout ): ?>
													<div class="slider-content">
														<!-- Star Rating (Only show ratings if they exist) -->
														<?php if ( $customer_rating ) : ?>
															<div class="star_rating"><span class="stars-container stars-<?php echo esc_attr( ( $customer_rating * 100/5 ) ); ?>">★★★★★</span></div>
														<?php endif; ?>

														<!-- Testimonial Description -->
														<p class="slider-description" style="<?php echo esc_attr( $descriptionstyles ); ?>">
															<?php if ( $customer_review ) : ?>
																<?php echo esc_html( mb_substr( $customer_review, 0, 105 ) . ( strlen( $customer_review ) > 30 ? '...' : '' ) ); ?>
															<?php endif; ?>
														</p>

														<!-- Author Information -->
														
														<span class="slider-author" style="<?php echo esc_attr( $authorstyles ); ?>">
															<?php if ( $customer_name ) : ?>
																<?php echo esc_html( $customer_name ); ?>
															<?php endif; ?>
														</span>

														<span class="slider-author-desc" style="<?php echo esc_attr( $author_desc_styles ); ?>">
															<?php if ( $customer_location ) : ?>
																<?php echo esc_html( $customer_location ); ?>
															<?php endif; ?>
														</span>

														<?php if ( $customer_review ) : ?>
															<span class="slider-author-reviewlink" style="<?php echo esc_attr( $view_review_styles ); ?>">View Review</span>
															<div class="popup-review-content">
																<?php if ( $customer_rating ) : ?>
																	<div class="star_rating">
																		<span class="stars-container stars-<?php echo esc_attr( ( $customer_rating * 100/5 ) ); ?>">★★★★★</span>
																	</div>
																<?php endif; ?>
																<div class="popup-review-desc">
																	<?php echo wp_kses_post( $customer_review ); ?>
																</div>
															</div>
														<?php endif; ?>
													</div>
												<?php else : ?>
													<div class="slider-content">
														<!-- Author Information -->
	
														<div class="author-info">
															<div class="author-info-left">
																<img src="<?php echo esc_url( $customer_photo ); ?>" alt="<?php echo esc_attr( $customer_name ); ?>">
															</div>
															<div class="author-info-right">
																<span class="slider-author" style="<?php echo esc_attr( $authorstyles ); ?>">
																	<?php if ( $customer_name ) : ?>
																		<?php echo esc_html( $customer_name ); ?>
																	<?php endif; ?>
																</span>
																<!-- Star Rating (Only show ratings if they exist) -->
																<?php if ( $customer_rating ) : ?>
																	<div class="star_rating"><span class="stars-container stars-<?php echo esc_attr( ( $customer_rating * 100/5 ) ); ?>">★★★★★</span></div>
																<?php endif; ?>
															</div>
														</div>
														<!-- Testimonial Description -->
														<?php if ( $customer_review ) : ?>
															<p class="slider-description" style="<?php echo esc_attr( $descriptionstyles ); ?>">
																<?php echo esc_html( $customer_review ); ?>
															</p>
														<?php endif; ?>
													</div>
												<?php endif; ?>
											</div>
										</div>
									<?php endwhile; ?>
								<?php } 
								elseif ( defined( 'REST_REQUEST' ) && REST_REQUEST ) { ?>
									<p>Testimonials not found.</p> <?php
								} ?>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>

		<?php
		$html = ob_get_clean();
		return $html;
	}
}

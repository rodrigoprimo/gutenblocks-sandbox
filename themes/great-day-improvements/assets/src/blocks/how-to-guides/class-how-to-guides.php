<?php
/**
 * Registers the great-day-improvements/how-to-guides block.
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
 *  Class for the great-day-improvements/how-to-guides block.
 */
class How_To_Guides extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'how-to-guides';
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
				'blockID'    		=> '',
				'heading'   		=> '',
				'showHeading' 		=> true,
				'showButton' 		=> true,
				'headingColor' 		=> '',
				'boxBgColor'   		=> '',
				'postLimit'     	=> '',
				'getMoreGuidesUrl'  => '',
			)
		);

		$block_id    			= isset( $attributes['blockID'] ) ? $attributes['blockID'] : '';
		$heading     			= isset( $attributes['heading'] ) ? $attributes['heading'] : '';
		$show_heading  			= isset( $attributes['showHeading'] ) ? $attributes['showHeading'] : true;
		$show_button  			= isset( $attributes['showButton'] ) ? $attributes['showButton'] : true;
		$heading_color 			= isset( $attributes['headingColor'] ) ? $attributes['headingColor'] : '';
		$box_backgroundColor    = isset( $attributes['boxBgColor'] ) ? $attributes['boxBgColor'] : '';
		$post_limit   			= isset( $attributes['postLimit'] ) ? $attributes['postLimit'] : 2;
		$get_more_guides_url   	= isset( $attributes['getMoreGuidesUrl'] ) ? $attributes['getMoreGuidesUrl'] : '#';

		$bg_class = '';
		if($box_backgroundColor){
			$bg_class = 'has_bg_color';
		}

		$classes = 'service-locator-footer-top '. $bg_class;

		$block_attributes = array(
			'id'    => $block_id,
			'class' => esc_attr( $classes ),
			
		);

		$heading_styles = $this->get_style_string(
			array(
				'color' => wp_kses_post( $heading_color ),
			)
		);

		if ( '' !== $box_backgroundColor ) {
			$boxbackground_styles = $this->get_style_string(
				array(
					'background-color' => wp_kses_post( $box_backgroundColor ),
				)
			);
		}

		ob_start();
		?>

		<div <?php echo wp_kses_post( get_block_wrapper_attributes( $block_attributes ) ); ?> style="<?php echo esc_attr( $boxbackground_styles ); ?>">
			<div class="service-locator-footer-top-inner">
				<div class="container">
					<?php if ( ! empty( $heading ) && $show_heading && !defined( 'REST_REQUEST' ) ) : ?>
						<div class='service-locator-footer-top-title'>
							<h2 class="section-heading" style="<?php echo esc_attr( $heading_styles ); ?>">
								<?php echo wp_kses_post( $heading ); ?>
							</h2>
						</div>
					<?php endif; ?>

					<div class="items">
						<?php
						// Define the custom query arguments for the 'guides' custom post type.
						$args = array(
							'post_type'      			=> 'guides',
							'posts_per_page'         	=> $post_limit,
							'post_status'    			=> 'publish', // Ensure only published posts are fetched
							'no_found_rows'  			=> true, // Performance optimization for no pagination
							'no_found_rows'          	=> true,
							'update_post_term_cache' 	=> false,
							'update_post_meta_cache' 	=> false,
						);

						// Execute the custom query
						$query = new \WP_Query( $args );

						// Check if the query returned any posts
						if ( $query->have_posts() ) :
							while ( $query->have_posts() ) : $query->the_post();

								// Retrieve the featured image URL with a fallback
								$feature_image_url = has_post_thumbnail() ? get_the_post_thumbnail_url( get_the_ID(), 'medium' ) : 'https://placehold.co/249x249';
								?>

								<div class="item">
									<div class="item-image">
										<!-- Display featured image with fallback -->
										<img decoding="async" loading="lazy" width="249" height="249" src="<?php echo esc_url( $feature_image_url ); ?>" alt="<?php the_title_attribute(); ?>">
									</div>
									<div class="item-content">
										<h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
										<p class="arrow-link"><a href="<?php the_permalink(); ?>"><?php esc_html_e( 'Learn More', 'great-day-improvements' ); ?></a></p>
									</div>
								</div>

							<?php endwhile; ?>
							<?php wp_reset_postdata(); // Reset the post data after the custom query ?>
						<?php else : ?>
							<!-- Fallback message if no posts are found -->
							<p><?php esc_html_e( 'No guides available.', 'great-day-improvements' ); ?></p>
						<?php endif; ?>
					</div>
					<?php
					if( $show_button ) : ?>
						<div class="wp-block-buttons more-btn">
							<div class="wp-block-button is-style-outline">
								<p class="wp-block-button__link btn"><a href="<?php echo esc_url( $get_more_guides_url ); ?>"><?php esc_html_e( 'Get More Guides', 'great-day-improvements' ); ?></a></p>
							</div>
						</div>
					<?php endif; ?>
				</div>
			</div>
		</div>
		<?php
		$html = ob_get_clean();
		return $html;

	}
}

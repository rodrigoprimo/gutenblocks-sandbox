<?php
/**
 * Registers the great-day-improvements/brand-lists block.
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
 * Brand_Lists class.
 */
class Brand_Lists extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'brand-lists';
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
				'blockID'    		=> '',
				'brands'  			=> array(),
				'backgroundColor'   => '',
				'linkTarget'     	=> true,
				'autoPlay'        	=> true,
				'arrowVisibility' 	=> true,
			)
		);

		$block_id		= isset( $attributes['blockID'] ) ? $attributes['blockID'] : '';
		$brands     	= isset( $attributes['brands'] ) ? $attributes['brands'] : array();
		$logo_target 	= isset( $attributes['linkTarget'] ) && $attributes['linkTarget'] ? '_blank' : '_self';
		$auto_play    	= isset( $attributes['autoPlay'] ) ? $attributes['autoPlay'] : true;
		$arrow_vis    	= isset( $attributes['arrowVisibility'] ) ? $attributes['arrowVisibility'] : true;
		$bg_color     	= isset( $attributes['backgroundColor'] ) && ! empty( $attributes['backgroundColor'] ) ? $attributes['backgroundColor'] : '';

		$bg_class = '';
		$styles   = array();
		if ( $bg_color ) {
			$bg_class = 'has_bg_color';
			$styles['background-color'] = $bg_color;
		}

		// Fetch new brands from the database
		$new_brands = $this->get_new_brands($brands);

		$sticky_top_header = get_field( 'make_top_header_sticky', 'option' );
		$sticky_class = "";
		if( $sticky_top_header ) {
			$sticky_class = " fixed-header-top";
		}
		
		// Combine existing brands with new brands
		// $brands = array_merge($brands, $new_brands);
		// Wrapper attribues.

		// Check if the request is a REST request (i.e., block editor)
		if (defined('REST_REQUEST') && REST_REQUEST) {
			$attr = array(
				'class' => 'header-top hide-on-edit ' . $bg_class,
				'style' => $this->get_style_string( $styles ),
			);
		} else {
			$attr = array(
				'class' => 'header-top ' . $bg_class . $sticky_class,
				'style' => $this->get_style_string( $styles ),
			);
		}
		$wrapper_attributes = get_block_wrapper_attributes( $attr );

		ob_start();
		
		?>
		<div <?php echo wp_kses_post( $wrapper_attributes ); ?> data-auto="<?php echo esc_attr( $auto_play ); ?>" data-arrow="<?php echo esc_attr( $arrow_vis ); ?>">
			<div class="container">
				<div class="header-top-brands-list__inner">
					<div class="header-top-brands-list__media">
						<?php
						if ( ! empty( $brands ) ) :
							foreach ( $brands as $brand ) :
								$brand_id			= ( isset( $brand['brand_id'] ) && ! empty( $brand['brand_id'] ) ) ? $brand['brand_id'] : '';
								$brand_logo_link  	= function_exists( 'get_field' ) ? get_field( 'brand_url', $brand_id ) : get_the_permalink();
								$brand_logo_url		= function_exists( 'get_field' ) ? get_field( 'brand_logo', $brand_id ) : '';
								$brand_logo_alt		= ( isset( $brand['brand_name'] ) && ! empty( $brand['brand_name'] ) ) ? $brand['brand_name'] : 'Brand Logo';
								
								if ( ! empty( $brand_logo_url ) ) :
									?>
									<div class="header-top-brands-list__item">
										<?php
										if ( isset( $brand_logo_link ) && ! empty( $brand_logo_link ) ) :
											?>
											<a href="<?php echo esc_url( $brand_logo_link ); ?>" target="<?php echo esc_attr( $logo_target ); ?>" rel="noopener">
												<img src="<?php echo esc_url( $brand_logo_url ); ?>" alt="<?php echo esc_attr( $brand_logo_alt ); ?>" />
											</a>
											<?php
										else :
											?>
											<img src="<?php echo esc_url( $brand_logo_url ); ?>" alt="<?php echo esc_attr( $brand_logo_alt ); ?>" />
											<?php
										endif;
										?>
									</div>
									<?php
								endif;
							endforeach;
						endif;
						?>
					</div>
				</div>
			</div>
		</div>

		<?php
		$html = ob_get_clean();
		return $html;
	}

	/**
	 * Fetch new brands from the database.
	 *
	 * @param array $existing_brands Existing brands.
	 * @return array New brands.
	 */
	private function get_new_brands(array $existing_brands): array {
		// Get existing brand IDs
		$existing_brand_ids = wp_list_pluck($existing_brands, 'brand_id');

		// Query for new brands, excluding existing ones
		$args = array(
			'post_type' 		=> 'brands', 
			'post_status' 		=> 'publish',
			'posts_per_page' 	=> -1, 
			'post__not_in' 		=> $existing_brand_ids, // Exclude existing brand IDs
		);

		$query = new \WP_Query($args);
		$new_brands = array();

		if ($query->have_posts()) {
			while ($query->have_posts()) {
				$query->the_post();
				$brand_id   = get_the_ID();
				$brand_name = get_the_title();
				$brand_url  = get_the_permalink();
				$brand_logo = function_exists( 'get_field' ) ? get_field( 'brand_logo', $brand_id ) : '';
				// Add the brand to the new brands array
				$new_brands[] = array(
					'brand_id' => $brand_id,
					'brand_name' => $brand_name,
					'brand_logo' => $brand_logo,
					'brand_url' => $brand_url,
				);
			}
			wp_reset_postdata();
		}

		return $new_brands;
	}
}

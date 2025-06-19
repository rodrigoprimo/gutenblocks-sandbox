<?php
/**
 * Registers the great-day-improvements/gdi-categories block.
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
 *  Class for the great-day-improvements/gdi-categories block.
 */
class GDI_Categories extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'gdi-categories';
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
				'layout'   => '',
				'taxonomy' => 'category'
				
			)
		);
		
		$layout   = isset( $attributes['layout'] ) ? $attributes['layout'] : 'multi-cat';
		$taxonomy = isset( $attributes['taxonomy'] ) ? $attributes['taxonomy'] : 'category';
		$bg_color = isset( $attributes['bgColor'] ) ? $attributes['bgColor'] : '';
		$html           = '';
		$bg_class       = '';
		$layout_class   = '';
		$block_style    = array();
		$text_styles    = '';
				
		if ( isset( $attributes['textColor'] ) && ! empty( $attributes['textColor'] ) ) {
			$text_styles = 'style="' . $this->get_style_string( array( 'color' => $attributes['textColor'] ) ) . '"';
		}
		if ( isset( $attributes['borderColor'] ) && ! empty( $attributes['borderColor'] ) ) {
			$block_style['border-color'] = $attributes['borderColor'];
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
		$classes = 'post-cat-wrapper ' . $bg_class . $layout_class;


		$wrapper_attributes = get_block_wrapper_attributes(
			array(
				'class' => $classes,
				'style' => $this->get_style_object( $block_style ),
			)
		);

		$post_terms = 'single-cat' === $layout ?  $this->get_primary_term( get_the_ID(), $taxonomy ) : get_the_terms( get_the_ID(), $taxonomy );

		ob_start();
		?>
		<div <?php echo wp_kses_post( $wrapper_attributes ); ?>>
			<?php
			if ( $post_terms && ! is_wp_error( $post_terms ) ) {
				if ( 'single-cat' === $layout ) {
					?>
					<span class="taxonomy-single-term" <?php echo wp_kses_post( $text_styles ); ?>><?php echo esc_html( $post_terms->name ); ?></span>
					<?php
				} else {
					?>
					<div class="taxonomy-list-terms">
						<?php
						$total_terms = count( $post_terms );
						$cnt         = 0;
						foreach ( $post_terms as $current_term ) {
							?>
							<span class="taxonomy-term" <?php echo wp_kses_post( $text_styles ); ?>><?php echo esc_html( $current_term->name ); ?></span>
							<?php
							$cnt++;
							if ( $cnt < $total_terms ) {
								?>
								<span class="taxonomy-term-separator"></span>
								<?php
							}
						}
						?>
					</div>
					<?php
				}
			}
			?>
		</div>
		<?php
		$html = ob_get_clean();

		return $html;
	}

	/**
	 * Retrieves the primary term for a given post and taxonomy.
	 *
	 * This function first attempts to use the Yoast SEO plugin's primary term feature.
	 * If Yoast SEO is not available or no primary term is set, it falls back to the first term in the list of terms for the given taxonomy.
	 *
	 * @param int    $post_id  The ID of the post.
	 * @param string $taxonomy The taxonomy slug.
	 *
	 * @return WP_Term|null The primary term object if found, or null if no terms are found or an error occurs.
	 */
	public function get_primary_term( $post_id, $taxonomy ) {
		
		if ( function_exists( 'yoast_get_primary_term' ) ) {
			$primary_term_id = yoast_get_primary_term( $taxonomy, $post_id );
			if ( $primary_term_id ) {
				$primary_term = get_term( $primary_term_id, $taxonomy );
				if ( $primary_term && ! is_wp_error( $primary_term ) ) {
					return $primary_term;
				}
			}
		}
		$primary_terms = get_the_terms( $post_id, $taxonomy );
	
		return $primary_terms && ! is_wp_error( $primary_terms ) && isset( $primary_terms[0] ) ? $primary_terms[0] : null;
	}
}

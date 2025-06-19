<?php
/**
 * Registers the great-day-improvements/header-top block.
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
 *  Class for the great-day-improvements/header-top block.
 */
class Header_Top extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'header-top';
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
		// Block attributes.
		$attributes = wp_parse_args(
			$attributes,
			array(
				'blockID'         => '',
				'images'          => array(),
				'backgroundColor' => ''
			)
		);

		$block_id        = $attributes['blockID'];
		$images          = $attributes['images'];
		$backgroundColor = $attributes['backgroundColor'];

		$block_style = array();
		if ( '' !== $backgroundColor ) {
			$block_style['background-color'] = $backgroundColor;
		}


		$sticky_top_header = get_field( 'make_top_header_sticky', 'option' );
		$sticky_class = "";
		if( $sticky_top_header ) {
			$sticky_class = "fixed-header-top";
		}

		// Wrapper attribues.
		$attr = array(
			'class' => 'header-top' . $sticky_class,
			'id'    => $block_id,
			'style' =>  $this->get_style_object( $block_style ),
		);

		$wrapper_attributes = get_block_wrapper_attributes( $attr );

		ob_start();
		?>
		<div <?php echo wp_kses_post( $wrapper_attributes ); ?>>
			<div class="container">
				<div class="header-top-brands-list__inner">
					<div class="header-top-brands-list__media">
						<?php
						if ( ! empty( $images ) ) :
							foreach ( $images as $image ) :
								$logo_link   = ( isset( $image['logolink'] ) && ! empty( $image['logolink'] ) ) ? $image['logolink'] : '';
								$logo_target = isset( $image['linkTarget'] ) && $image['linkTarget'] ? '_blank' : '_self';
								if ( ! empty( $image['url'] ) ) :
									?>
									<div class="header-top-brands-list__item">
										<?php
										if ( isset( $logo_link ) && ! empty( $logo_link ) ) :
											?>
											<a href="<?php echo esc_url( $logo_link ); ?>" target="<?php echo esc_attr( $logo_target ); ?>" rel="noopener">
												<img src="<?php echo esc_url( $image['url'] ); ?>" alt="<?php echo esc_attr( $image['alt'] ); ?>" />
											</a>
											<?php
										else :
											?>
											<img src="<?php echo esc_url( $image['url'] ); ?>" alt="<?php echo esc_attr( $image['alt'] ); ?>" />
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
		return ob_get_clean();
	}
}

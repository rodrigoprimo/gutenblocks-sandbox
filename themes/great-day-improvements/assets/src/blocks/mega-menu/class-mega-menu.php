<?php

/**
 * Registers the great-day-improvements/mega-menu block.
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
 *  Class for the great-day-improvements/mega-menu block.
 */
class Mega_Menu extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'mega-menu';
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

		global $blog_id;
		$attributes = wp_parse_args(
			$attributes,
			array(
				'blockID' => '',
			)
		);

		$block_id = $attributes['blockID'];

		$block_classes = array(
			'mega-menu',
			'alignfull',
			'site-header--main'

		);

		// Get string of attributes of the features that the block supports.
		$wrapper_attributes = get_block_wrapper_attributes(
			array(
				'id'    => $block_id,
				'class' => $this->get_classes( $block_classes ),
			)
		);

		$sticky_bottom_header = get_field( 'make_bottom_header_sticky', 'option' );
        $sticky_class = "";
        if( $sticky_bottom_header ) {
            $sticky_class = " fixed-header";
        }
		
		$menu_content = $this->get_menu_content_by_slug( GREAT_DAY_IMPROVEMENTS_PRIMARY_HEADER );

		ob_start();
		?>
		<div <?php echo wp_kses_post( $wrapper_attributes ); ?>>
			<div class="mega-menu__navigation<?php echo esc_attr( $sticky_class ); ?>">
				<div class="site-header primary-menu-wrapper">
					<div class="primary-menu">
						<?php
						if ( ! empty( $menu_content ) ) {
							echo wp_kses_post( $menu_content );
						}
						?>
					</div>
				</div>
			</div>
		</div>
		<?php
		return ob_get_clean();
	}


	/**
	 * Get menu content by slug.
	 *
	 * @param string $menu_slug The slug of the menu post.
	 * @return string The content of the menu post, or an error message if not found.
	 */
	private function get_menu_content_by_slug( string $menu_slug ): string {
		$menu_post = wpcom_vip_get_page_by_path( $menu_slug, OBJECT, 'gdi-menu' );
		if ( $menu_post ) {
			return apply_filters( 'the_content', $menu_post->post_content );
		}
		return '';
	}
}
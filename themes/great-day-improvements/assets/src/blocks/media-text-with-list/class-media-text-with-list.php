<?php
/**
 * Registers the great-day-improvements/media-text-with-list block.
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
 *  Class for the great-day-improvements/media-text-with-list block.
 */
class Media_Text_With_List extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'media-text-with-list';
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
						'showButton'          => true,
						'heading'             => '',
						'description'         => '',
						'buttonText'          => '',
						'bgColor'             => '',
						'headingColor'        => '',
						'descColor'           => '',
						'listColor'           => '',
						'buttonBgColor'       => '',
						'buttonTextColor'     => '',
						'layout'              => '',
						'list'                => [],
						'images'              => [],
						'htmlAnchor'          => '',
					)
				);
		
				$show_button            = $attributes['showButton'];
				$heading                = $attributes['heading'];
				$description            = $attributes['description'];
				$heading                = $attributes['heading'];
				$button_text            = $attributes['buttonText'];
				$background_color       = $attributes['bgColor'];
				$heading_color          = $attributes['headingColor'];
				$desc_color             = $attributes['descColor'];
				$list_color             = $attributes['listColor'];
				$button_bg_color        = $attributes['buttonBgColor'];
				$button_text_color      = $attributes['buttonTextColor'];
				$layout                 = $attributes['layout'];
				$list                   = $attributes['list'];
				$images                 = $attributes['images'];
				$html_anchor       		= isset( $attributes['htmlAnchor'] ) ? $attributes['htmlAnchor'] : '';

				$bg_class = '';
				if($background_color){
					$bg_class = 'has_bg_color';
				}

				$classes = 'media-text-with-list ' . $bg_class;

				// Wrapper attribues.
				$attr = array(
					'class' => esc_attr( $classes ),
					'id' 	=> esc_attr( $html_anchor ),
				);

				$background_styles = '';
				$heading_styles = '';
				$desc_styles = '';
				$list_styles = '';
				$button_styles = '';
				
				if ( '' !== $background_color ) {
					$background_styles = $this->get_style_string(
						array(
							'background-color' => sanitize_hex_color( $background_color ),
						)
					);
				}

				if ( '' !== $heading_color ) {

					$heading_styles = $this->get_style_string(
						array(
							'color' => sanitize_hex_color( $heading_color ),
						)
					);
				}

				if ( '' !== $desc_color ) {
					$desc_styles = $this->get_style_string(
						array(
							'color' => sanitize_hex_color( $desc_color ),
						)
					);
				}

				if ( '' !== $list_color ) {
					$list_styles = $this->get_style_string(
						array(
							'color' => sanitize_hex_color( $list_color ),
						)
					);
				}

				if ( '' !== $button_bg_color || '' !== $button_text_color ) {
					$button_styles = $this->get_style_string(
						array(
							'color' => sanitize_hex_color( $button_text_color ),
							'background-color' => sanitize_hex_color( $button_bg_color ),
						)
					);
				}

				if ( '' !== $list_color ) {
					$list_styles = $this->get_style_string(
						array(
							'color' => sanitize_hex_color( $list_color ),
						)
					);
				}

				$bg_class = '';
				if($background_color){
					$bg_class = 'has_bg_color';
				}

				// Set elements attributes.
				$inner_classes = array(
					'media-text-with-list__inner',
					$layout === 'left-cnt' ? 'flex-direction-row-reverse' : ''
				);
		
				$inner_attr = array(
					'class' => $this->get_classes( $inner_classes ),
				);
		
				// Wrapper attributes.
				$wrapper_attributes = get_block_wrapper_attributes( $attr );

				ob_start();
				?>
				<div <?php echo wp_kses_post( $wrapper_attributes ); ?> style="<?php echo esc_attr( $background_styles ); ?>">
					<div class="container">
						<div <?php echo wp_kses_post( $this->get_html_attributes( $inner_attr ) ); ?>>
							<?php if ( '' !== $description || '' !== $heading ) : ?>
								<div class="media-text-with-list__content">
									<?php if ( '' !== $heading ) : ?>
										<h2 class="media-text-with-list__heading" style="<?php echo esc_attr( $heading_styles ); ?>"><?php echo wp_kses_post( $heading ); ?></h2>
									<?php endif; ?>
									<?php if ( '' !== $description ) : ?>
										<p class="media-text-with-list__description" style="<?php echo esc_attr( $desc_styles ); ?>"><?php echo wp_kses_post( $description ); ?></p>
									<?php endif; ?>
									<?php
										$filteredList = array_filter($list, function($item) {
											return !empty($item['listText']);
										});
									?>
									<?php if ( !empty( $filteredList ))  : ?>
									<ul class="media-text-with-list__list-cnt">
										<?php foreach ($filteredList as $item) : ?>
											<li style="<?php echo esc_attr( $list_styles ); ?>"><?php echo wp_kses_post($item['listText']); ?></li>
										<?php endforeach; ?>
									</ul>
									<?php endif; ?>
									<?php if ( $show_button && '' !== $button_text ) : ?>
										<div class="wp-block-buttons">
											<div class="wp-block-button">
												<p class="wp-block-button__link" style="<?php echo esc_attr( $button_styles ); ?>"><?php echo wp_kses_post( $button_text ); ?></p>
											</div>
										</div>
									<?php endif; ?>
								</div>
							<?php endif; ?>
							<div class="media-text-with-list__images-container">
								<div class="media-text-with-list__images <?php echo count($images) === 2 ? 'grid-2-image-layout' : (count($images) === 3 ? 'grid-3-image-layout' : ''); ?>">
									<?php foreach ($images as $image) : ?>
										<?php if (!empty($image['imgURL'])) : ?>
											<div class="media-text-with-list__image-wrapper">
												<img src="<?php echo esc_url($image['imgURL']); ?>" alt="<?php echo esc_attr($image['imgAlt']); ?>" width="<?php echo esc_attr( $image['imgWidth']); ?>" height="<?php echo esc_attr( $image['imgHeight'] ); ?>" class="media-text-with-list__img" />
											</div>
										<?php endif; ?>
									<?php endforeach; ?>
								</div>
							</div>
						</div>
					</div>
				</div>
				<?php
				return ob_get_clean();
	}
}

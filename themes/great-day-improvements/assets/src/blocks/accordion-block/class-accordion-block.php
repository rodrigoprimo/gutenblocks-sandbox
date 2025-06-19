<?php
/**
 * Registers the great-day-improvements/accordion-block block.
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
 * Accordion_Block class.
 */
class Accordion_Block extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'accordion-block';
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
				'blockID'      => '',
				'listItems'    => array(),
				'sectionTitle' => '',
				'showHeading'    => true,
				'backgroundColor' => '',
				'headingColor' => '',
				'titleColor' => '',
				'iconColor' => '#FF5000',
				'descColor' => '',
			)
		);

		$block_id      = $attributes['blockID'];
		$list_items    = $attributes['listItems'];
		$section_title = $attributes['sectionTitle'];
		$show_heading    = $attributes['showHeading'];
		$background_color = $attributes['backgroundColor'];
		$heading_color = $attributes['headingColor'];
		$title_color = $attributes['titleColor'];
		$icon_color = $attributes['iconColor'];
		$desc_color = $attributes['descColor'];


		$bg_class = '';
		$styles = array();
		$path_styles = $this->get_style_string(
			array(
				'fill' => sanitize_hex_color( '#ffffff' ),
			)
		);
		if($background_color){
			$bg_class = 'has_bg_color';
			$styles['background-color'] = wp_kses_post( $background_color );
			$path_styles = $this->get_style_string(
				array(
					'fill' => sanitize_hex_color( $background_color ),
				)
			);
		}

		$classes = 'accordion-section ' . $bg_class;

		$block_attributes = array(
			'id'    => $block_id,
			'class' => esc_attr( $classes ),
			'style' => $this->get_style_string( $styles ),
		);

		$heading_styles = $this->get_style_string(
			array(
				'color' => sanitize_hex_color( $heading_color ),
			)
		);

		$title_styles = $this->get_style_string(
			array(
				'color' => sanitize_hex_color( $title_color ),
			)
		);

		$icon_styles = $this->get_style_string(
			array(
				'fill' => sanitize_hex_color( $icon_color ),
			)
		);

		$desc_styles = $this->get_style_string(
			array(
				'color' => sanitize_hex_color( $desc_color ),
			)
		);

		ob_start();
		?>
		<div <?php echo wp_kses_post( get_block_wrapper_attributes( $block_attributes ) ); ?>>
			<div class="container">
				<div class="accordion-section-inner">
					<?php if ( $show_heading && ! empty( $section_title ) ) : ?>
						<h2 style="<?php echo esc_attr( $heading_styles ); ?>"><?php echo wp_kses_post( $section_title ); ?></h2>
					<?php endif; ?>
					<div class="accordions">
						<?php if ( count( $list_items ) > 0 ) : ?>
							<?php foreach ( $list_items as $index => $data ) : ?>
								<div class="accordion">
									<div class="accordion-title">
										<?php if ( $data['title'] ) : ?>
											<h3 style="<?php echo esc_attr( $title_styles ); ?>"><?php echo wp_kses_post( $data['title'] ); ?></h3>
										<?php endif; ?>
										<svg width="43" height="43" viewBox="0 0 43 43" style="<?php echo esc_attr( $icon_styles ); ?>" xmlns="http://www.w3.org/2000/svg">
											<circle cx="21.5" cy="21.5" r="21.5" fill="inherit"/>
											<path d="M21.2303 27.7401C21.3647 27.8745 21.5469 27.95 21.7369 27.95C21.927 27.95 22.1092 27.8745 22.2436 27.7401L26.2978 23.6859C26.3663 23.6198 26.4209 23.5407 26.4584 23.4533C26.496 23.3659 26.5157 23.2718 26.5166 23.1767C26.5174 23.0815 26.4993 22.9871 26.4632 22.8991C26.4272 22.811 26.374 22.731 26.3067 22.6637C26.2394 22.5964 26.1594 22.5432 26.0713 22.5071C25.9832 22.4711 25.8889 22.453 25.7937 22.4538C25.6985 22.4546 25.6045 22.4744 25.5171 22.512C25.4296 22.5495 25.3506 22.6041 25.2844 22.6726L22.4536 25.5034L22.4536 16.0126C22.4536 15.8225 22.3781 15.6402 22.2437 15.5058C22.1093 15.3714 21.927 15.2959 21.7369 15.2959C21.5469 15.2959 21.3646 15.3714 21.2302 15.5058C21.0958 15.6402 21.0203 15.8225 21.0203 16.0126L21.0203 25.5034L18.1894 22.6726C18.0543 22.542 17.8732 22.4698 17.6853 22.4714C17.4974 22.4731 17.3177 22.5484 17.1848 22.6813C17.0519 22.8142 16.9766 22.9939 16.9749 23.1818C16.9733 23.3697 17.0455 23.5508 17.1761 23.6859L21.2303 27.7401Z" style="<?php echo esc_attr( $path_styles ); ?>"/>
										</svg>
									</div>
									<div class="accordion-content">
										<div class='accordion-content-wrap' style="<?php echo esc_attr( $desc_styles ); ?>">
											<?php if ( $data['description'] ) : ?>
												<p><?php echo wp_kses_post( $data['description'] ); ?></p>
											<?php endif; ?>
											<?php if ( isset( $data['list'] ) && is_array( $data['list'] ) && count( $data['list'] ) > 0 ) : ?>
												<ul>
													<?php foreach ( $data['list'] as $list => $listdata ) : ?>
														<li><?php echo wp_kses_post( $listdata ); ?></li>
													<?php endforeach; ?>
												</ul>
											<?php endif; ?>
										</div>
									</div>
								</div>
							<?php endforeach; ?>
						<?php endif; ?>
					</div>
				</div>
			</div>
		</div>

		<?php
		$html = ob_get_clean();
		return $html;
	}
}

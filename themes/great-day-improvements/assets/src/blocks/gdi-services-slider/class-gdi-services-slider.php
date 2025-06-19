<?php
/**
 * Registers the great-day-improvements/gdi-services-slider block.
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
 * Gdi_Services_Slider class.
 */
class Gdi_Services_Slider extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'gdi-services-slider';
		$this->setup_hooks();
	}

	public function setup_hooks() {
		add_action( 'enqueue_block_editor_assets', array( $this, 'enqueue_editor_assets' ) );
	}

	public function enqueue_editor_assets() {
		wp_enqueue_script( 'gdi-slick-script', GREAT_DAY_IMPROVEMENTS_LIBRARY_URI . '/js/slick.min.js', array( 'jquery' ), '1.8.1', true );
		wp_enqueue_style( 'gdi-slick-style', GREAT_DAY_IMPROVEMENTS_LIBRARY_URI . '/css/slick.min.css', array(), '1.8.1', 'all' );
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
				'heading'    => '',
				'subHeading' => '',
				'listItems'  => array(),
				'showHeading' => '',
				'showSubHeading' => '',
				'showNumbers' => '',
				'bgColor' => '',
				'headingColor' => '',
				'subHeadingColor' => '',
				'titleColor'    => '',
				'numberColor'    => '',
				'numberBgColor'    => '',
				'iconColor' => ''
			)
		);

		
		$heading     = $attributes['heading'];
		$sub_heading     = $attributes['subHeading'];
		$list_items  = $attributes['listItems'];
		$show_heading  = $attributes['showHeading'];
		$show_subheading  = $attributes['showSubHeading'];
		$show_numbers  = $attributes['showNumbers'];
		$bg_color = $attributes['bgColor'];
		$heading_color = $attributes['headingColor'];
		$subheading_color    = $attributes['subHeadingColor'];
		$title_color    = $attributes['titleColor'];
		$number_color    = $attributes['numberColor'];
		$number_bg_color    = $attributes['numberBgColor'];
		$icons_color     = isset( $attributes['iconColor'] ) && ! empty( $attributes['iconColor'] ) ? $attributes['iconColor'] : '';


		$show_numbers_class = '';
		if(!$show_numbers){
			$show_numbers_class = ' hide-numbers';
		}

		$bg_class = '';
		$styles = array();
		if($bg_color){
			$bg_class = 'has_bg_color';
			$styles['background-color'] = wp_kses_post( $bg_color );
		}

		$styles['--slide-number-color'] = $number_color ? $number_color : 'var(--wp--preset--color--white)';
		$styles['--slide-number-bg-color'] = $number_bg_color ? $number_bg_color : 'var(--wp--preset--color--primary)';
		$styles['--gdi-services-slider-icons-color'] = $icons_color ? $icons_color : 'var(--wp--preset--color--black)';
		

		$classes = 'gdi-services-slider ' . $bg_class . $show_numbers_class;

		$block_attributes = array(
			'class' => esc_attr( $classes ),
			'style' => $this->get_style_string( $styles ),
		);

		$heading_styles = $this->get_style_string(
			array(
				'color' => sanitize_hex_color( $heading_color ),
			)
		);

		$subheading_styles = $this->get_style_string(
			array(
				'color' => sanitize_hex_color( $subheading_color ),
			)
		);

		$title_styles = $this->get_style_string(
			array(
				'color' => sanitize_hex_color( $title_color ),
			)
		);

		ob_start();
		?>
		<div <?php echo wp_kses_post( get_block_wrapper_attributes( $block_attributes ) ); ?>>
			<div class="container">
				<div class="gdi-services-slider-inner">
					<div class="title-desc">
						<?php if ( $show_heading && $heading ) : ?>
							<h2 style="<?php echo esc_attr( $heading_styles ); ?>"><?php echo wp_kses_post( $heading ); ?></h2>
						<?php endif; ?>
						<?php if ( $show_subheading && $sub_heading ) : ?>
							<p style="<?php echo esc_attr( $subheading_styles ); ?>"><?php echo wp_kses_post( $sub_heading ); ?></p>
						<?php endif; ?>
					</div>
					<div class="gdi-services-slides">
						<?php if ( count( $list_items ) > 0 ) : ?>
							<?php foreach ( $list_items as $index => $data ) : ?>
								<div class="gdi-service-slide">
									<?php if ( $data['mediaURL'] ) : ?>
										<div class="img-wrap">
											<img loading="lazy" width="<?php echo esc_attr( $data['mediaWidth'] ); ?>" height="<?php echo esc_attr( $data['mediaHeight'] ); ?>" src="<?php echo esc_url( $data['mediaURL'] ); ?>" alt="<?php echo esc_attr( $data['mediaAlt'] ); ?>" />
										</div>
									<?php endif; ?>
									<?php if ( $data['title'] ) : ?>
										<h3 style="<?php echo esc_attr( $title_styles ); ?>" data-number="<?php echo esc_attr( $index + 1 ); ?>"><?php echo wp_kses_post( $data['title'] ); ?></h3>
									<?php endif; ?>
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

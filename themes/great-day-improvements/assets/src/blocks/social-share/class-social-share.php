<?php
/**
 * Registers the great-day-improvements/social-share block.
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
 *  Class for the great-day-improvements/social-share block.
 */
class Social_Share extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'social-share';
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

		// get string of attributes of the features that the block supports.
		$wrapper_attributes = get_block_wrapper_attributes();

		$socialbg_styles = '';
		if ( isset( $attributes['socialbgColor'] ) && ! empty( $attributes['socialbgColor'] ) ) {
			$socialbg_styles = 'style="' . $this->get_style_string( array( 'background-color' => $attributes['socialbgColor'] ) ) . '"';
		}

		$social_links      	  = get_field( 'gdi_social_media_links', 'option' ); 
		$facebook_url 		  = isset( $social_links['gdi_facebook_url'] ) ? $social_links['gdi_facebook_url'] : 'https://www.facebook.com/GreatDayImprovements/';
		$instagram_url 		  = isset( $social_links['gdi_instagram_url'] ) ? $social_links['gdi_instagram_url'] : '';
		$linkedin_url 		  = isset( $social_links['gdi_linkedin_url'] ) ? $social_links['gdi_linkedin_url'] : 'https://www.linkedin.com/company/great-day-improvements-llc/';
		$twitter_url 		  = isset( $social_links['gdi_twitter_url'] ) ? $social_links['gdi_twitter_url'] : '';
		$email_newsletter_url = isset( $social_links['gdi_email_newsletter_url'] ) ? $social_links['gdi_email_newsletter_url'] : '';

		$social_links = array(
			'facebook'         => !empty( $facebook_url ) ? $facebook_url : '',
			'instagram'        => !empty( $instagram_url ) ? $instagram_url : '',
			'linkedin'  	   => !empty( $linkedin_url ) ? $linkedin_url : '',
			'twitter'  		   => !empty( $twitter_url ) ? $twitter_url : '',
			'email_newsletter' => !empty( $email_newsletter_url ) ? $email_newsletter_url : '',
		);

		ob_start();
		?>
		<div <?php echo wp_kses_post( $wrapper_attributes ); ?>>
			<div class="site-footer__social-wrapper">
				<ul class="site-footer__social">
					<?php foreach ( $social_links as $platform => $url ) : ?>
						<?php if ( ! empty( $url ) ) : ?>
							<li key="site-footer-social-<?php echo esc_attr( $platform ); ?>" >
								<a href="<?php echo esc_url( $url ); ?>"
									class="site-footer__social-icon <?php echo esc_attr( $platform ); ?>"
									target="_blank" rel="noopener noreferrer" aria-label="<?php echo esc_attr( $platform ); ?>" <?php echo wp_kses_post( $socialbg_styles ); ?>></a>
							</li>
						<?php endif; ?>
					<?php endforeach; ?>
				</ul>
			</div>
		</div>
		<?php
		return ob_get_clean();
	}
}

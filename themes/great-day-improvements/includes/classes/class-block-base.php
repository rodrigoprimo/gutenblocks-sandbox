<?php
/**
 * Abstract class for Block Registration
 *
 * @package great-day-improvements
 */

namespace GREAT_DAY_IMPROVEMENTS\Includes;

use GREAT_DAY_IMPROVEMENTS\Includes\Traits\Singleton;

/**
 * Base Block class for all of our blocks.
 */
abstract class Block_Base {
	use Singleton;

	/**
	 * Block arguments.
	 *
	 * @var array args passed to block.
	 */
	protected $_block_args = array();

	/**
	 * Block name.
	 *
	 * @var name of the block.
	 */
	protected $_block;

	/**
	 * Register Block. Called on `init`.
	 */
	final public function init(): void {
		$name            = "great-day-improvements/{$this->_block}";
		$render_callback = 'render_callback';

		if ( method_exists( $this, $render_callback ) ) {
			$this->_block_args['render_callback'] = array( $this, $render_callback );
		}

		// Set default, assume no block registration to this point.
		$has_block = false;

		// Check the register and determine if we have a block already by name.
		if ( class_exists( '\WP_Block_Type_Registry', false ) ) {
			$registry  = \WP_Block_Type_Registry::get_instance();
			$has_block = $registry->is_registered( $name );
		}

		$block_directory = GREAT_DAY_IMPROVEMENTS_SRC_BLOCK_DIR_PATH . '/' . $this->_block;

		// If this is a custom block, and it's not yet registered.
		// Register.
		if ( ! $has_block ) {
			register_block_type(
				$block_directory,
				$this->_block_args
			);
		}

		// Added default button blocks styles variation
		register_block_style(
			'core/button',
			array(
				'name'         => 'quote',
				'label'        => __( 'Quote Style', 'great-day-improvements' ),
			)
		);
	}

	/**
	 * Get html attributes.
	 *
	 * @param array $attributes array.
	 * @return array
	 */
	public function get_html_attributes( $attributes ) {
		if ( ! is_array( $attributes ) || empty( $attributes ) ) {
			return '';
		}

		$output = '';
		foreach ( $attributes as $name => $value ) {
			if ( ! empty( $value ) ) {
				$output .= $name . '="' . esc_attr( $value ) . '" ';
			}
		}
		return trim( $output );
	}

	/**
	 * Get style string from style array.
	 *
	 * @param array $style_array The style array.
	 * @return string The style string.
	 */
	public function get_style_string( $style_array, $echo = false ) {
		if ( ! is_array( $style_array ) || empty( $style_array ) ) {
			return '';
		}

		$output = (
			implode(
				';',
				array_map(
					function ( $k, $v ) {
						return $k . ':' . $v;
					},
					array_keys( $style_array ),
					$style_array
				)
			)
		);

		if ( $echo ) {
			echo esc_attr( $output );
		} else {
			return esc_attr( $output );
		}
	}

	/**
	 * Get style string from style array.
	 *
	 * @param array   $style_array The style array.
	 * @param boolean $echo_it Echo style.
	 * @return string The style string.
	 */
	public function get_style_object( $style_array, $echo_it = false ) {
		if ( ! is_array( $style_array ) || empty( $style_array ) ) {
			return '';
		}

		$output = (
			implode(
				';',
				array_map(
					function ( $k, $v ) {
						return $k . ':' . $v;
					},
					array_keys( $style_array ),
					$style_array
				)
			)
		);

		if ( $echo_it ) {
			echo esc_attr( $output );
		} else {
			return esc_attr( $output );
		}
	}

	/**
	 * Impload Classes from array
	 *
	 * @param array $class_array classes array.
	 * @return array
	 */
	public function get_classes( $class_array ) {
		if ( ! is_array( $class_array ) || empty( $class_array ) ) {
			return '';
		}

		return (
			implode( ' ', array_filter( $class_array ) )
		);
	}

	/**
	 * Check if the given URL is a youtube video.
	 *
	 * @param string $url The URL to check.
	 * @return bool
	 */
	public function is_youtube_video( $url ) {
		$pattern = '/^(http(s)?:\/\/)?((w){3}.)?youtu(be|.be)?(\.com)?\/.+/';
		return preg_match( $pattern, $url );
	}

	/**
	 * Retrieve the most popular service type terms.
	 *
	 * This function fetches terms from the `service-type` taxonomy that are marked 
	 * as popular (`meta_key: popular_service_type`) and sorts them by the 
	 * `order_number` meta key in ascending order. Cached results are used when available.
	 *
	 * @return array|WP_Error List of popular terms or a WP_Error object on failure.
	 */
	public function get_popular_service_type_terms() {
		// Generate a unique transient key for caching popular service type terms.
		$transient_key = 'gdi_most_popular_service_type_terms';

		// Attempt to retrieve terms from the transient cache.
		$popular_terms = get_transient($transient_key);

		// If no cached terms are found or the user is logged in, fetch fresh data.
		if (false === $popular_terms || is_user_logged_in()) {
			$taxonomy = 'service-type';

			// Arguments for fetching terms from the database.
			$term_query_args = [
				'taxonomy'   => $taxonomy,
				'hide_empty' => false, // Include terms without associated posts.
				'meta_query' => [ //phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
					[
						'key'     => 'popular_service_type',
						'value'   => '1',
						'compare' => '=', // Fetch only terms marked as popular.
					],
				],
				'meta_key'   => 'order_number', // Use the 'order_number' meta key for sorting.
				'orderby'    => 'meta_value_num',
				'order'      => 'ASC', // Sort in ascending order.
			];

			// Fetch terms based on the query arguments.
			$popular_terms = get_terms($term_query_args);

			// Validate the result before caching.
			if (!is_wp_error($popular_terms) && !empty($popular_terms)) {
				// Cache the terms for 30 minutes to minimize database queries.
				set_transient($transient_key, $popular_terms, 30 * MINUTE_IN_SECONDS);
			}
		} 

		// Return the list of popular terms.
		return $popular_terms;
	}

		/**
	 * Get allowed tags including script tag
	 *
	 * @return array
	 */
	public function gdi_get_allowed_html() {
		$allowed_html = wp_kses_allowed_html( 'post' );
		$allowed_html['img']['srcset'] = 1;
		$script_tag   = array(
			'iframe'   => array(
				'src'             => true,
				'id'              => true,
				'title'           => true,
				'type'            => true,
				'async'           => true,
				'width'           => true,
				'height'          => true,
				'data-src'        => true,
				'loading'         => true,
				'class'           => true,
				'style'           => array(
					'width'    => true,
					'height'   => true,
					'position' => true,
				),
				'allowfullscreen' => true,
				'frameborder'     => true,
				'referrerpolicy'  => true,
			),
			'form'     => array(
				'action'  => true,
				'method'  => true,
				'class'   => true,
				'role'    => true,
				'style'   => true,
				'id'      => true,
				'name'    => true,
				'enctype' => true,
			),
			'label'    => array(
				'class' => true,
				'for'   => true,
				'style' => true,
			),
			'div'      => array(
				'class' => true,
				'id'    => true,
				'style' => true,
			),
			'input'    => array(
				'type'        => true,
				'placeholder' => true,
				'name'        => true,
				'class'       => true,
				'value'       => true,
				'id'          => true,
				'style'       => true,
			),
			'button'   => array(
				'type'       => true,
				'class'      => true,
				'aria-label' => true,
				'id'         => true,
				'style'      => true,
				'value'      => true,
				'name'       => true,
			),
			'form'     => array(
				'action'  => true,
				'method'  => true,
				'class'   => true,
				'role'    => true,
				'style'   => true,
				'id'      => true,
				'name'    => true,
				'enctype' => true,
			),
			'label'    => array(
				'class' => true,
				'for'   => true,
				'style' => true,
			),
			'div'      => array(
				'class' => true,
				'id'    => true,
				'style' => true,
			),
			'input'    => array(
				'type'        => true,
				'placeholder' => true,
				'name'        => true,
				'class'       => true,
				'value'       => true,
				'id'          => true,
				'style'       => true,
			),
			'button'   => array(
				'type'       => true,
				'class'      => true,
				'aria-label' => true,
				'id'         => true,
				'style'      => true,
				'value'      => true,
				'name'       => true,
			),
			'ul'       => array(
				'id'    => true,
				'class' => true,
				'role'  => true,
			),
			'li'       => array(
				'class' => true,
				'role'  => true,
			),
			'li'       => array(
				'class' => true,
			),
			'br'       => array(),
			'a'        => array(
				'href'           => true,
				'class'          => true,
				'rel'            => true,
				'style'          => true,
				'target'         => true,
				'aria-label'     => true,
				'data-form-link' => true,
			),
			'img'      => array(
				'loading'  => true,
				'decoding' => true,
				'width'    => true,
				'height'   => true,
				'src'      => true,
				'class'    => true,
				'alt'      => true,
				'style'    => true,
				'srcset'   => true,
				'sizes'    => true,
			),
			'span'     => array(
				'class'     => true,
				'data-href' => true,
			),
			'nav'      => array(
				'class'      => true,
				'role'       => true,
				'aria-label' => true,
			),
			'p'        => array( 'class' => true ),
			'h2'       => array(
				'class'           => true,
				'role'            => true,
				'aria-multiline'  => true,
				'aria-label'      => true,
				'aria-readonly'   => true,
				'contenteditable' => true,
				'style'           => true,
			),
			'h5'       => array(
				'class' => true,
			),
			'h4'       => array(
				'class' => true,
			),
			'h3'       => array(
				'class' => true,
			),
			'fieldset' => array(
				'class' => true,
			),
			'legend'   => array(
				'class' => true,
			),
			'script'   => array(
				'src'   => true,
				'type'  => true,
				'async' => true,
				'id'    => true,
			),
			'noscript' => array(
				'src'   => true,
				'type'  => true,
				'async' => true,
			),
			'svg'      => array(
				'xmlns'       => true,
				'fill'        => true,
				'viewbox'     => true,
				'role'        => true,
				'aria-hidden' => true,
				'focusable'   => true,
				'height'      => true,
				'width'       => true,
				'class'       => true,
				'id'          => true,
			),
			'path'     => array(
				'd'               => true,
				'fill'            => true,
				'id'              => true,
				'data-name'       => true,
				'stroke'          => true,
				'stroke-linecap'  => true,
				'stroke-linejoin' => true,
				'stroke-width'    => true,
			),
			'g'        => array(
				'id'        => true,
				'data-name' => true,
				'transform' => true,
			),

		);
		// Allow inline style tag.
		$allowed_html['style'] = true;
		$allowed_html          = array_merge( $allowed_html, $script_tag );

		return $allowed_html;
	}

}

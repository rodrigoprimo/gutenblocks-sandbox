<?php

/**
 * Registers the great-day-improvements/guide-table-detail block.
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
 *  Class for the great-day-improvements/guide-table-detail block.
 */
class Guide_Table_Detail extends Block_Base
{

	/**
	 * Constructor.
	 */
	public function __construct()
	{
		$this->_block = 'guide-table-detail';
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
				'skills_label'    => '',
				'skills' => '',
				'skills_balance' => '',
				'description' => '',
				'cost_label' => '',
				'cost' => '',
				'estimated_time_label' => '',
				'estimated_time' => '',
			)
		);

		$skills_label = isset($attributes['skills_label']) ? $attributes['skills_label'] : '';
		$skills = isset($attributes['skills']) ? (int) $attributes['skills'] : 0;
		$skills_balance = max(0, 5 - $skills);
		$skills_level = [ 'Easy', 'Easy to Moderate', 'Moderate', 'Moderate to Hard', 'Hard' ];
		$description = isset($attributes['description']) ? $attributes['description'] : '';
		$cost_label = isset($attributes['cost_label']) ? $attributes['cost_label'] : '';
		$cost = isset($attributes['cost']) ? $attributes['cost'] : '';
		$estimated_time_label = isset($attributes['estimated_time_label']) ? $attributes['estimated_time_label'] : '';
		$estimated_time = isset($attributes['estimated_time']) ? $attributes['estimated_time'] : '';


		$classes = 'gdi-guide-table-details__wrapper';

		$block_attributes = array(
			'class' => esc_attr($classes),
		);

		ob_start();
?>
		<div <?php echo wp_kses_post(get_block_wrapper_attributes($block_attributes)); ?>>
			<div class="gdi-guide-table-detail-inner">
				<div>
					<h2 class="sr-only">Guide details</h2>
					<div class="gdi-guide-table-details">
						<div class="gdi-guide-table-details__primary">
							<h3 class="gdi-guide-table-details__title"><?php echo esc_html($skills_label); ?></h3>
							<div class="gdi-guide-table-details__content">
								<div class="gdi-guide-table-details__skill-wrapper">
									<?php for ($i = 0; $i < $skills; $i++): ?>
										<span class="gdi-guide-table-details__skill rated"></span>
									<?php endfor; ?>
									<?php for ($i = 0; $i < $skills_balance; $i++): ?>
										<span class="gdi-guide-table-details__skill unrated"></span>
									<?php endfor; ?>
								</div>
								<span class="sr-only">
									<span class="gdi-guide-table-details__skill-number"><?php echo esc_html($skills); ?></span>
									<?php esc_html_e('out of', 'multidots-custom-blocks'); ?>
									<span class="gdi-guide-table-details__skill-max">5</span>
								</span>
								<span class="gdi-guide-table-details__skill-level">
									<?php echo isset($skills_level[$skills - 1]) ? esc_html($skills_level[$skills - 1]) : ''; ?>
								</span>
								<span class="gdi-guide-table-details__skill-description">
									<?php echo esc_html($description); ?>
								</span>
							</div>
						</div>

						<div class="gdi-guide-table-details__secondary">
							<h3 class="gdi-guide-table-details__title"><?php echo esc_html($cost_label); ?></h3>
							<div class="gdi-guide-table-details__content">
								<span class="gdi-guide-table-details__estimated-cost"><?php echo esc_html($cost); ?></span>
							</div>
						</div>

						<div class="gdi-guide-table-details__secondary">
							<h3 class="gdi-guide-table-details__title"><?php echo esc_html($estimated_time_label); ?></h3>
							<div class="gdi-guide-table-details__content">
								<span class="gdi-guide-table-details__estimated-time"><?php echo esc_html($estimated_time); ?></span>
							</div>
						</div>
					</div>

				</div>
			</div>
		</div>

<?php
		$html = ob_get_clean();
		return $html;
	}
}

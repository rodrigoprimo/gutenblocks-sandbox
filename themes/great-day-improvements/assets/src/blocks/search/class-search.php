<?php
/**
 * Registers the great-day-improvements/search block.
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
 *  Class for the great-day-improvements/search block.
 */
class Search extends Block_Base {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->_block = 'search';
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
		array $attributes,
		string $content,
		WP_Block $block
	): string {

		$attributes = wp_parse_args(
			$attributes,
			array(
				'heading' => 'Search Result'
			)
		);

		$heading = $attributes['heading'];
	
		// Wrapper Attributes.
		$wrapper_attributes = get_block_wrapper_attributes(
			array(
				'class' => 'great-day-improvements-search',
			)
		);
	
		global $wp_query;
	
		$search_text  = filter_input(INPUT_GET, 's', FILTER_SANITIZE_SPECIAL_CHARS);
		$category     = filter_input(INPUT_GET, 'category', FILTER_SANITIZE_SPECIAL_CHARS);
		$sort_by      = filter_input(INPUT_GET, 'sort_by', FILTER_SANITIZE_SPECIAL_CHARS); // New filter for sorting
	
		$current_page = max(1, get_query_var('paged'));
		$pagination_html = paginate_links(
			array(
				'base'      => esc_url(home_url('/')) . '?s=' . urlencode($search_text) . '&category=' . urlencode($category) . '&sort_by=' . urlencode($sort_by) . '&paged=%#%',
				'format'    => '',
				'current'   => $current_page,
				'total'     => $wp_query->max_num_pages,
				'prev_text' => '<span class="dashicons dashicons-arrow-left-alt"></span>',
				'next_text' => '<span class="dashicons dashicons-arrow-right-alt"></span>',
			)
		);
	
		ob_start();
		?>
		<div <?php echo wp_kses_post($wrapper_attributes); ?>>
			<div class="container">
				<?php if ( $heading ) : ?>
						<h1 class="section-heading"><?php echo wp_kses_post( $heading ); ?></h1>
					<?php endif; ?>
				<div class="search-sort-wrapper">
					<div class="search-form-wrap">
						<form class="search-form" action="<?php echo esc_url(home_url('/')); ?>" method="GET">
							<div class="fields-wrap">
								<?php 
								$popular_service_types = $this->get_popular_service_type_terms();
								if (!empty($popular_service_types)) : ?>
									<div class="field f-category">
										<select name="category" id="category">
											<option value=""><?php esc_html_e('Select Category', 'great-day-improvements'); ?></option>
											<?php foreach ($popular_service_types as $popular_service_type) : 
												$service_type_name = isset($popular_service_type->name) && !empty($popular_service_type->name) ? $popular_service_type->name : '';
												$service_type_slug = isset($popular_service_type->slug) && !empty($popular_service_type->slug) ? $popular_service_type->slug : '';
												
												if (!empty($service_type_name) && !empty($service_type_slug)) : ?>
													<option value="<?php echo esc_attr($service_type_slug); ?>" <?php selected($category, $service_type_slug); ?>>
														<?php echo esc_html($service_type_name); ?>
													</option>
												<?php endif; ?>
											<?php endforeach; ?>
										</select>
									</div>
								<?php endif; ?>
								<div class="field f-search">
									<input type="text" name="s" class="search-form-search" placeholder="Search" value="<?php echo esc_attr($search_text); ?>">
								</div>
								<button type="submit">Search</button>
							</div>
						</form>
						<div id="error-message" class="error-message"></div> <!-- Error message container -->
					</div>
					<div class="sort-options">
						<span><?php esc_html_e('Sort by:', 'great-day-improvements'); ?></span>
						<?php if ( 'newest' === $sort_by || empty( $sort_by ) ) : ?>
							<a href="<?php echo esc_url(home_url('/')); ?>?s=<?php echo urlencode($search_text); ?>&category=<?php echo urlencode($category); ?>&sort_by=oldest" class="<?php echo ($sort_by === 'newest') ? 'down-icon sorting-text' : 'sorting-text'; ?>"><?php esc_html_e('Newest', 'great-day-improvements'); ?></a>
						<?php else : ?>
							<a href="<?php echo esc_url(home_url('/')); ?>?s=<?php echo urlencode($search_text); ?>&category=<?php echo urlencode($category); ?>&sort_by=newest" class="<?php echo ($sort_by === 'oldest') ? 'up-icon sorting-text' : 'sorting-text'; ?>"><?php esc_html_e('Newest', 'great-day-improvements'); ?></a>
						<?php endif; ?>
					</div>
				</div>
				<div class="search-result-container">
					<div class="search-result__listing-container">
						<?php
						if (have_posts()) :
							while (have_posts()) :
								the_post();
								$current_post_link = get_the_permalink();
								$placeholder_image = GREAT_DAY_IMPROVEMENTS_SRC_IMG_URI . '/placeholder-image.png';
								?>
								<div class ="search-result">
									<div class="search-result-thumbnail">
										<?php if (has_post_thumbnail()) : ?>
											<?php the_post_thumbnail('medium'); ?>
										<?php else : ?>
											<img src="<?php echo esc_url($placeholder_image); ?>" alt="<?php echo esc_attr(get_the_title()); ?>" class="thumbnail-placeholder" />
										<?php endif; ?>
									</div>
									<div class="search-result-content">
										<h6 class="search-result-title">
											<?php echo esc_html(get_the_title()); ?>
										</h6>
										<p class="search-result-date">
											<?php echo esc_html(get_the_date()); // Display the post date ?>
										</p>
										<div class="search-result-excerpt">
											<?php the_excerpt(); ?>
										</div>
										<div class="search-result-view-more">
											<a href="<?php echo esc_url($current_post_link); ?>" target="_blank"><?php echo esc_html__('View', 'great-day-improvements'); ?></a>
										</div>
									</div>
								</div>
								<?php
							endwhile; ?>
						<?php else : ?>
							<div class="search-no-result-wrapper">
								<h5><?php esc_html_e('No results found', 'great-day-improvements'); ?></h5>
							</div>
							<?php
						endif;
						?>
					</div>
					<div class='search-list__paginations'>
						<div class="search-list__paginations--numbers">
							<?php
							echo wp_kses_post($pagination_html);
							?>
						</div>
						<div class="search-list__paginations--goto">
							<form action="<?php echo esc_url(home_url('/')); ?>" method="GET">
								<input type="hidden" name="s" value="<?php echo esc_attr($search_text); ?>">
								<input type="hidden" name="category" value="<?php echo esc_attr($category); ?>">
								<input type="hidden" name="sort_by" value="<?php echo esc_attr($sort_by); ?>"> <!-- Include sort_by in the form -->
								<label for="goto-page" class="goto-page-label"><?php esc_html_e('Go to page:', 'great-day-improvements'); ?></label>
								<input type="text" name="paged" id="goto-page" placeholder="<?php esc_attr_e('Page', 'great-day-improvements'); ?>" style="width: 65px;">
								<span><?php echo esc_html__(' / ' . $wp_query->max_num_pages); ?></span>
								<button type="submit"><?php esc_html_e('Go', 'great-day-improvements'); ?></button>
							</form>
						</div>
					</div>
				</div>
			</div>
		</div>
		<?php
		return ob_get_clean();
	}
}

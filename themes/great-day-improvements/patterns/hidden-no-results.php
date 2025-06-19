<?php
/**
 * Title: Hidden No Results Content
 * Slug: great-day-improvements/hidden-no-results-content
 * Inserter: no
 *
 * @package great-day-improvements
 */

?>
<!-- wp:paragraph -->
<p>
<?php echo esc_html_x( 'Sorry, but nothing matched your search terms. Please try again with some different keywords.', 'Message explaining that there are no results returned from a search', 'great-day-improvements' ); ?>
</p>
<!-- /wp:paragraph -->

<!-- wp:search {"label":"<?php echo esc_html_x( 'Search', 'label', 'great-day-improvements' ); ?>","placeholder":"<?php echo esc_attr_x( 'Search...', 'placeholder for search field', 'great-day-improvements' ); ?>","showLabel":false,"buttonText":"<?php esc_attr_e( 'Search', 'great-day-improvements' ); ?>","buttonUseIcon":true} /-->

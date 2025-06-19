<?php
/**
 * Provide a admin area view for the plugin
 *
 * This file is used to markup the admin-facing aspects of the plugin.
 *
 * @link       https://www.multidots.com
 * @since      1.0.0
 *
 * @package    Custom_Contact_Form
 * @subpackage Custom_Contact_Form/admin/partials
 */

/**
 * This function used to displa metabox content for the contact lead.
 */
function ccf_lead_details_metabox_callback() {
	global $post;
	$lead_id = isset( $post->ID ) ? $post->ID : '';

	if ( empty( $lead_id ) ) {
		return;
	}
	$form_id   = get_post_meta( $lead_id, 'contact_form_id', true );
	$page_id   = get_post_meta( $lead_id, 'contact_page_id', true );
	$lead_data = get_post_meta( $lead_id, 'contact_lead_details', true );
	?>
	<div class="wrap">
		<div class="lead-details">
			<h2>Lead Details</h2>
			<h2 class='contact-form'>This lead send using this <?php edit_post_link( __( 'contact form', 'custom-contact-form' ), '', '', $form_id ); ?></h2>
			<h2 class='contact-page'>This lead send from this <a href='<?php echo esc_url( get_the_permalink( $page_id ) ); ?>'>page</a></h2>
			<table class="form-table" role="presentation">
				<tbody>
					<?php
					if ( ! empty( $lead_data ) && is_array( $lead_data ) ) :
						foreach ( $lead_data as $value ) :
							?>
						<tr>
							<td scope="row"><strong><?php echo wp_kses_post( $value['label'] ); ?>:<strong></td>
							<?php if ( isset( $value['type'] ) && 'Dropdown Select' === $value['type'] ) : 
								$dropdown_value = implode(',', array_column($value['value'], 'text')); ?>
								<td><p><?php echo esc_html($dropdown_value ); ?></p></td>
							<?php else: ?>
								<td><p><?php echo esc_html( $value['value'] ); ?></p></td>
							<?php endif; ?>
						</tr>
							<?php
						endforeach;
					endif;
					?>
				</tbody>
			</table>
		</div>
	</div>
	<?php
}
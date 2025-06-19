/**
 * File admin.js.
 *
 * Handles admin scripts
 */
(function ($) {
	'use strict';
	jQuery(document).ready(function($) {
		function toggleAuthFields() {
			var authType = $('input[name="gdi_service_locator_settings[auth_type]"]:checked').data('type');

			// Hide all related authentication rows initially
			$('#api_username_field').closest('tr').addClass('hidden');
			$('#api_password_field').closest('tr').addClass('hidden');
			$('#api_auth_value_field').closest('tr').addClass('hidden');

			// Show or hide based on the selected auth type
			if (authType === 'username_password') {
				$('#api_username_field').closest('tr').removeClass('hidden');
				$('#api_password_field').closest('tr').removeClass('hidden');
			} else if (authType === 'authorization') {
				$('#api_auth_value_field').closest('tr').removeClass('hidden');
			}
		}
		
		// Initial call to set the visibility based on the current selected option
		toggleAuthFields();
		
		// Bind change event to the radio buttons
		$('input[name="gdi_service_locator_settings[auth_type]"]').change(function() {
			toggleAuthFields();
		});
	});
	
})(jQuery);

/**
 * GDI Wizard js
 */

(function ($) {
    $(document).ready(function () {
        // Iterate through each .acf-label
        $('.toplevel_page_gdi-settings .acf-label').each(function () {
            // Cache jQuery selectors for better performance
            var description = $(this).find('.description');
            var label = $(this).find('label');

            // Check if there is a description and if it's the only one following the label
            if (description.length && label.nextAll('p.description').length === 1) {
                // Create a tooltip
                var tooltip = $('<i class="info-circle dashicons-info-outline dashicons" aria-hidden="true"></i>');

                // Insert the tooltip after the label
                label.after(tooltip);
            }
        });

        $(document).on('click', '.reset-style-guide-btn #resetButton', function(event) {
            event.preventDefault(); // Prevent the default action
            event.stopPropagation(); // Stop the event from bubbling up
        
            // Confirm before proceeding with the reset.
            if (confirm('Are you sure you want to reset the site wizard style guide options to their default values?')) {
                $.ajax({
                    type: 'POST',
                    url: siteWizardConfig.ajaxUrl,
                    data: {
                        action: 'reset_style_guide_options',
                        nonce: siteWizardConfig.ajax_nonce
                    },
                    success: function(response) {
                        if (response.success) {
                            alert('The site wizard style guide options have been successfully reset to their default values.');
                            // Optionally reload the page to reflect changes
                            location.reload();
                        } else {
                            alert('An error occurred while resetting the style guide options. Please try again later.');
                        }
                    },
                    error: function(xhr, status, error) {
                        console.error('AJAX Error:', status, error);
                        alert('An unexpected error occurred while attempting to reset the style guide options. Please check your connection and try again.');
                        // Optionally reload the page to ensure the UI is in a consistent state
                        location.reload();
                    }
                });
            }
        });
    });

})(jQuery);

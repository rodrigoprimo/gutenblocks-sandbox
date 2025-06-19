/**
 * File custom-video-button.js.
 *
 * Handles video play button for different blocks.
 *
 * @param {jQuery} $
 */
(function ($) {
	'use strict';

	$(document).ready(function () {
        $('.accordion-title').click(function () {
            // Get the main parent .accordions of the clicked title
            const parentAccordions = $(this).closest('.accordions');
            
            // Find the parent .accordion of the clicked title
            const parentAccordion = $(this).closest('.accordion');

            // Get the content associated with the clicked title
            const content = $(this).next('.accordion-content');
            
            // Slide up all other contents within the same parent .accordions
            parentAccordions.find('.accordion-content').not(content).slideUp();
            
            // Remove is_active class from all .accordion within the same parent
            parentAccordions.find('.accordion').not(parentAccordion).removeClass('is_active');

            // Toggle the clicked content and add/remove is_active class to/from the clicked .accordion
            content.slideToggle();
            parentAccordion.toggleClass('is_active');
        });
    });

})(jQuery);

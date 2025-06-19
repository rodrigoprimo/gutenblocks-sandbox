// Styles
import '../scss/main.scss';

// Javascript
import './navigation/index';

import './frontend/index';

(function ($) {
    "use strict";
    // Smooth scrolling on link click
    $('a[href^="#"]').on('click', function(event) {
        event.preventDefault(); // Prevent default anchor click behavior
        
        const target = this.hash;
        const $target = $(target);

        if ($target.length) { // Check if the target exists
            const headerHeight = $('header.wp-block-template-part').outerHeight(); // Get header height
            const offset = headerHeight + 50; // Add 50px offset
            
            $('html, body').animate({
                scrollTop: $target.offset().top - offset
            }, 800, 'swing', function() {
                // Optional: update URL in the address bar
                window.location.hash = target;
            });
        }
    });
    $(document).ready(function() {
        // Smooth scrolling on page load with hash
        if (window.location.hash) {
            const target = window.location.hash;
            const $target = $(target);

            if ($target.length) { // Check if the target exists
                const brand_slider = $('.gdi-about-brands--slider__wrapper ' + target);
                if ( 0 < brand_slider.length && brand_slider.parents('.gdi-about-brands--slider__item').hasClass('slick-slide') ) {
                    const slideIndex =  brand_slider.closest('.slick-slide').data('slick-index');
                    if ( slideIndex !== undefined ) {
                        $('.gdi-about-brands--slider__wrapper').slick('slickGoTo', slideIndex);
                    }
                }
                const headerHeight = $('header.wp-block-template-part').outerHeight(); // Get header height
                const offset = headerHeight + 50; // Add 50px offset

                $('html, body').animate({
                    scrollTop: $target.offset().top
                }, 800, 'swing');
            }
        }

        // Handle form submission
		$(document).on('submit', '.search-form-wrap .search-form', function (e) {
			const category = $(this).find('#category').val(); // Scope to the current form
			const searchInput = $(this).find('.search-form-search').val().trim(); // Scope to the current form
			const errorMessageContainer = $(this).siblings('#error-message'); // Use siblings to find the error message
	
			// Clear any previous error messages
			errorMessageContainer.hide().text('');
	
			if (!category && !searchInput) {
				errorMessageContainer.text("Please enter either a search term or choose a category to search.");
				errorMessageContainer.show(); // Show the error message
				e.preventDefault(); // Prevent form submission
			}
		});
	
		// Remove error message when user inputs in search field
		$(document).on('input', '.search-form-wrap .search-form-search', function () {
			const errorMessageContainer = $(this).closest('.search-form').siblings('#error-message');
			errorMessageContainer.hide(); // Hide the error message when typing
		});
	
		// Remove error message when user selects a category
		$(document).on('change', '.search-form-wrap #category', function () {
			const errorMessageContainer = $(this).closest('.search-form').siblings('#error-message');
			errorMessageContainer.hide(); // Hide the error message when a category is selected
		});
    });
})(jQuery);
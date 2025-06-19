/**
 * File why-choose-us.js.
 *
 *
 * @param {jQuery} $
 */
(function ($) {
	'use strict';

	jQuery(document).ready(function ($) {
		if ($('.hero-banner-section .categories-list').length) {

			if (window.innerWidth <= 600 && $('.hero-banner-section .categories-list').children().length > 3) {
				jQuery('.categories-list').slick({
					slidesToShow: 3, // Show 3 slides for mobile
					slidesToScroll: 3,
					arrows: true,
					dots: true,
					infinite: false,
					autoplay: false,
					responsive: [
						{
							breakpoint: 600,
							settings: {
								slidesToShow: 3,
								slidesToScroll: 3,
							}
						}
					]
				});
			} else if ($('.hero-banner-section .categories-list').children().length > 5) {
				// Assign slider for larger screens if children > 5
				jQuery('.categories-list').slick({
					slidesToShow: 5, // Show 5 slides for larger devices
					slidesToScroll: 5,
					arrows: true,
					dots: true,
					infinite: false,
					autoplay: false,
					responsive: [
						{
							breakpoint: 1200,
							settings: {
								slidesToShow: 4,
								slidesToScroll: 4,
							}
						}
					]
				});
			}

		}
		// Delegate the click event to handle dynamically added elements.
		$(document).on('click', '.categories-list .image-title', function (e) {
		
			// Get the LOB name and specifier from the clicked category.
			$(this).addClass('service-active');
			$(this).parent().siblings().find('.image-title').removeClass('service-active');
			const serviceTypeName = $(this).data('service-type-name');
			const selectedServiceType = $(this).data('service-type');

			// Find the nearest `.service-locator-wrap` before the `.categories-list`
			const serviceLocatorWrap = $(this).closest('.hero-banner-inner').find('.service-locator-wrap');

			// Find the `.service-locator-service-type` input field within this service locator
			const serviceTypeInput = serviceLocatorWrap.find('.service-locator-service-type');
		
			// Set the values in the nearest service-locator-service-type input field.
			serviceTypeInput.val(serviceTypeName || ''); 
			serviceTypeInput.attr('service-type', selectedServiceType || '');
		});
	});	
	
})(jQuery);

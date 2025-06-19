/**
 * File navigation.js.
 *
 * Handles toggling the navigation menu for small screens and enables TAB key
 * navigation support for dropdown menus.
 */
(function ($) {
	'use strict';

	$('.menu-toggle').click(function () {
		$('header .main-navigation').toggleClass('toggled');
	});

	// responsive menu css
	$('.main-navigation ul.menu>li.menu-item-has-children').on(
		'click',
		function () {
			const windowWidth = $(window).width();
			if (767 > windowWidth) {
				$(this).find('.sub-menu,.children').slideToggle();
				$(this).toggleClass('active-sub');
			}
		}
	);

	// Sticky Header
	$(window).scroll(function () {
		if ($(window).scrollTop() >= 50) {
			$('.great-day-improvements-site-header').addClass('fixed-header');
		} else {
			$('.great-day-improvements-site-header').removeClass('fixed-header');
		}
	});

	// Footer Back to top js
	$(".back-to-top").click(function(event) {
        event.preventDefault();
        $("html, body").animate({ scrollTop: 0 }, "slow");
    });

	// services locator slider js
	if ($('.service-locator-results .items')) {
		var totalSlides = $('.service-locator-results .items .item').length;
		jQuery('.service-locator-results .items').slick({
			slidesToShow: totalSlides >= 3 ? 3 : totalSlides,
			slidesToScroll: 1,
			arrows: true,
			infinite: false,
			dots: true,
			responsive: [
				{
				  breakpoint: 768,
				  settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
				  }
				}
			]
		});
	}

	// services slider js
	if ($('.gdi-brands--slider .gdi-brands--slider__wrapper')) {
		jQuery('.gdi-brands--slider .gdi-brands--slider__wrapper').slick({
			slidesToShow: 1,
			slidesToScroll: 1,
			arrows: true,
			dots: true,
			infinite: false
		});
	}

})(jQuery);

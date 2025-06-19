/**
 * File services-slider.js
 * 
 */
(function ($) {
    "use strict";

    $(document).ready(function () {
		const $itemBlocks = $('.team-section .items');

		function toggleSlickSlider() {
			$itemBlocks.each(function (index, element) {
				const $block = $(element);

				if ($(window).width() <= 767) {
					if (!$block.hasClass('slick-initialized')) {
						$block.slick({
							infinite: true,
							slidesToShow: 1,
							slidesToScroll: 1,
							arrows: true,
							dots: true,
						});
					}
				} else {
					if ($block.hasClass('slick-initialized')) {
						$block.slick('unslick');
					}
				}
			});
		}

		// Initial check
		toggleSlickSlider();

		// Re-check on window resize
		$(window).on('resize', function () {
			toggleSlickSlider();
		});
	});   

})( jQuery );
/**
 * JS file for the Our Brands block.
 * 
 */
(function ($) {
    "use strict";

    $(document).ready(function() {
        if ( 0 < $('.gdi-about-brands--slider .gdi-about-brands--slider__wrapper').length ) {
			$('.gdi-about-brands--slider .gdi-about-brands--slider__wrapper').each(function() {
				const dots = 'true' === $(this).parents('.gdi-about-brands--slider').data('dots') || 1 === $(this).parents('.gdi-about-brands--slider').data('dots');
				const arrows = 'true' === $(this).parents('.gdi-about-brands--slider').data('arrow') || 1 === $(this).parents('.gdi-about-brands--slider').data('arrow');
				const autoplay = 'true' === $(this).parents('.gdi-about-brands--slider').data('auto') || 1 === $(this).parents('.gdi-about-brands--slider').data('auto');
				$(this).slick({
					slidesToShow: 1,
					slidesToScroll: 1,
					arrows: arrows,
					dots: dots,
					infinite: false,
					autoplay: autoplay,
					autoplaySpeed: 5000,
					pauseOnHover: true,
					adaptiveHeight: true
				});
			});
        }
    });    

})( jQuery );
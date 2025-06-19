/**
 * File Testimonial.js
 * 
 */
(function ($) {
    "use strict";

    $(document).ready(function() {
        if ( 0 < $('.gdi-press-release--slider .gdi-press-release--slider__items').length ) {
			$('.gdi-press-release--slider .gdi-press-release--slider__items').each(function() {
				const arrows = 'true' === $(this).parents('.gdi-press-release--slider').data('arrow') || 1 === $(this).parents('.gdi-press-release--slider').data('arrow');
				const autoplay = 'true' === $(this).parents('.gdi-press-release--slider').data('auto') || 1 === $(this).parents('.gdi-press-release--slider').data('auto');
				$(this).slick({
					slidesToShow: 1,
					slidesToScroll: 1,
					arrows: arrows,
					dots: true,
					infinite: false,
					autoplay: autoplay,
					autoplaySpeed: 5000,
					pauseOnHover: true,
				});
			});
        }
    });    

})( jQuery );
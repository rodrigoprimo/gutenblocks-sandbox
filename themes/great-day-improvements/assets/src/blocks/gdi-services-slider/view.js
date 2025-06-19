/**
 * File services-slider.js
 * 
 */
(function ($) {
    "use strict";

	console.log("gdi-slider");

    $(document).ready(function() {
        if ( 0 < $('.gdi-services-slider .gdi-services-slides').length ) {
			$('.gdi-services-slider .gdi-services-slides').each(function() {
				// const dots = 'true' === $(this).parents('.gdi-services-slides').data('dots') || 1 === $(this).parents('.gdi-services-slides').data('dots');
				// const arrows = 'true' === $(this).parents('.gdi-services-slides').data('arrow') || 1 === $(this).parents('.gdi-services-slides').data('arrow');
				// const autoplay = 'true' === $(this).parents('.gdi-services-slides').data('auto') || 1 === $(this).parents('.gdi-services-slides').data('auto');
				$(this).slick({
					slidesToShow: 3,
					slidesToScroll: 1,
					arrows: true,
					variableWidth: true,
					infinite: false,
					responsive: [
						{
						  breakpoint: 768,
						  settings: {
							slidesToShow: 1,
							slidesToScroll: 1,
							variableWidth: false,
							dots: true,
						  }
						}
					]
				});
			});
        }
    });    

})( jQuery );
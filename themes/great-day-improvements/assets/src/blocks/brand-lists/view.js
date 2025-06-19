/**
 * File Testimonial.js
 * 
 */
(function ($) {
    "use strict";

    $(document).ready(function() {
        if ($('.header-top .header-top-brands-list__media')) {
          $('.header-top .header-top-brands-list__media').each(function() {
            
            const arrows = 'true' === $(this).parents('.header-top').data('arrow') || 1 === $(this).parents('.header-top').data('arrow');
            const autoplay = 'true' === $(this).parents('.header-top').data('auto') || 1 === $(this).parents('.header-top').data('auto');
            
            // Slider
            $(this).slick({
                slidesToShow: 7,
                slidesToScroll: 1,
                arrows: arrows,
                dots: false,
                infinite: false,
                autoplay: autoplay,
                autoplaySpeed: 5000,
                variableWidth: true,

                responsive: [
                    {
                      breakpoint: 1180,
                      settings: {
                        slidesToShow: 6,
                      }
                    },
                    {
                      breakpoint: 991,
                      settings: {
                        slidesToShow: 5,
                      }
                    },
                    {
                      breakpoint: 600,
                      settings: {
                        slidesToShow: 3,
                      }
                    }
                ]
            });
          });
        }
    });    

})( jQuery );
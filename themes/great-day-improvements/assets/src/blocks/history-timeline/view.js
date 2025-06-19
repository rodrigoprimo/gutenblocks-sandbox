/**
 * File history-timeline.js.
 *
 *
 * @param {jQuery} $
 */
(function ($) {
	'use strict';
    $(document).ready(function() { 
        if ( 0 < $('.history-timeline-section .history-timeline__wrapper').length ) {
    
            $(".history-timeline-labels").slick({
                slidesToShow: 1,
                slidesToScroll: 1,
                arrows: false,
                fade: true,
                draggable: false,
                asNavFor: ".history-timeline"
            });

            $('.history-timeline').slick({
                slidesToShow: 8,
                slidesToScroll: 1,
                speed: 0,
                focusOnSelect: true,
                centerMode: false,
                infinite: false,
                asNavFor: ".history-timeline-labels",
                arrows: true,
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
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 3,
                        }
                    }
                ]
            });
        }
    });

})(jQuery);

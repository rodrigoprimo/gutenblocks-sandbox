/**
 * File Media-Text-With-List.js
 * 
 */
(function ($) {
    "use strict";

    $(document).ready(function() {
        console.log("main");
        
        // Check if there are any image containers
        if ($('.media-text-with-list__images').length > 0) {
            console.log("inner");

            function initSlickSlider() {
                console.log("Initializing or destroying sliders based on screen width");
                $('.media-text-with-list__images').each(function() {
                    var $this = $(this);
                    
                    // Check if the container has more than one image
                    if ($this.find('.media-text-with-list__image-wrapper').length > 1) {
                        if ($(window).width() <= 768) {
                            if (!$this.hasClass('slick-initialized')) {
                                console.log("Initializing slick for", $this);
                                $this.slick({
                                    slidesToShow: 1,
                                    slidesToScroll: 1,
                                    dots: true,
                                    arrows: true,
                                    infinite: false,
                                    autoplay: false,
                                    autoplaySpeed: 5000,
                                    adaptiveHeight: true
                                });
                            }
                        } else {
                            if ($this.hasClass('slick-initialized')) {
                                console.log("Destroying slick for", $this);
                                $this.slick('unslick');
                            }
                        }
                    } else {
                        // Ensure single images do not have Slick initialized
                        if ($this.hasClass('slick-initialized')) {
                            console.log("Destroying slick for single image", $this);
                            $this.slick('unslick');
                        }
                    }
                });
            }

            // Run on page load and on window resize
            initSlickSlider();
            $(window).resize(function() {
                initSlickSlider();
            });
        }
    });    

})(jQuery);

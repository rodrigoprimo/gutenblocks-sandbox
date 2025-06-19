/**
 * File Testimonial.js
 * 
 */
(function ($) {
  "use strict";

  $(document).ready(function() {
      if ($('.layout-1 .testimonials-slider-inner-content .testimonials-slide-section')) {
        const $testimonialGridWrapper = jQuery('.testimonial-grid-wrapper');
      
        const dots = 'true' === $testimonialGridWrapper.data('dots') || 1 == $testimonialGridWrapper.data('dots');
        const arrows = 'true' === $testimonialGridWrapper.data('arrow') || 1 == $testimonialGridWrapper.data('arrow');
        const autoplay = 'true' === $testimonialGridWrapper.data('auto') || 1 == $testimonialGridWrapper.data('auto');
        
        // Get the number of slides to show from the data-show attribute
        const slidesToShow = parseInt($testimonialGridWrapper.data('show'));
          // Slider
          jQuery('.layout-1 .testimonials-slide-section').slick({
              slidesToShow: slidesToShow,
              slidesToScroll: slidesToShow,
              arrows: arrows,
              dots: dots,
              infinite: true,
              autoplay: autoplay,
              autoplaySpeed: 5000,

              responsive: [
                  {
                    breakpoint: 1180,
                    settings: {
                      slidesToShow: 3,
                      slidesToScroll: 3,
                      infinite: true,
                      dots: dots
                    }
                  },
                  {
                    breakpoint: 991,
                    settings: {
                      slidesToShow: 2,
                      slidesToScroll: 2,
                      initialSlide: 2
                    }
                  },
                  {
                    breakpoint: 600,
                    settings: {
                      slidesToShow: 1,
                      slidesToScroll: 1
                    }
                  }
              ]
          });

          // Review Popup
          document.querySelectorAll('.slider-author-reviewlink').forEach(link => {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                const popupContent = this.closest('.slider-content').querySelector('.popup-review-content').innerHTML;
                const popupHtml = `
                    <div class="testimonial-popup">
                        <div class="testimonial-popup-content-wrapper">
                            <span class="close"></span>
                            <div class="testimonial-popup-content">${popupContent}</div>
                        </div>
                    </div>`;
                document.body.insertAdjacentHTML('beforeend', popupHtml);

                // Close popup on .close button click
                document.querySelector('.testimonial-popup .close').addEventListener('click', removePopup);

                // Close popup on outside click
                document.querySelector('.testimonial-popup').addEventListener('click', function (e) {
                    if (!e.target.closest('.testimonial-popup-content')) {
                        removePopup();
                    }
                });

                // Close popup on ESC key press
                document.addEventListener('keydown', escKeyHandler);
            });
            
          });

          // Function to remove the popup
          function removePopup() {
            const popup = document.querySelector('.testimonial-popup');
            if (popup) {
                popup.remove();
            }
            // Remove the ESC key event listener when popup is removed
            document.removeEventListener('keydown', escKeyHandler);
          }

          // Function to handle ESC key press
          function escKeyHandler(e) {
            if (e.key === 'Escape') {
                removePopup();
            }
          }

      }

      const $testimonialBlocks = $('.layout-2 .testimonials-slider-inner-content .testimonials-slide-section');

      function toggleTestimonialSlickSlider() {
        $testimonialBlocks.each(function (index, element) {
          const $testimonialblock = $(element);

          if ($(window).width() <= 767) {
            if (!$testimonialblock.hasClass('slick-initialized')) {
              $testimonialblock.slick({
                infinite: true,
                slidesToShow: 1,
                slidesToScroll: 1,
                arrows: true,
                dots: true,
              });
            }
          } else {
            if ($testimonialblock.hasClass('slick-initialized')) {
              $testimonialblock.slick('unslick');
            }
          }
        });
      }

      // Initial check
      toggleTestimonialSlickSlider();

      // Re-check on window resize
      $(window).on('resize', function () {
        toggleTestimonialSlickSlider();
      });

  });    

})( jQuery );
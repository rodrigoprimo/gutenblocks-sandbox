/**
 * JS file for the Media Gallery block.
 * 
 */
(function ($) {
    "use strict";
    $(document).ready(function() {

		$(document).on('click', '.gallery-grid__inner .gallery-item__wrap', function(e) {
			const service = $(this).data('service');
			const brand = $(this).data('brand');
			const location = $(this).data('location');
			const limit = $(this).data('limit');	
			let _this = $(this);		
			$.ajax({
				type: 'POST',
				url: siteConfig.ajaxUrl,
				data: {
					action: 'gdi_get_media_gallery',
					nonce: siteConfig.ajax_nonce,
					service: service ? service : '',
					brand: brand ? brand : '',
					location: location ? location : '',
					limit: limit ? limit : 10,
				},
				success: function (response) {
					
					let modalMain = _this.parents('.gallery-grid-wrapper').find('.gallery-popup');
					let modalTop  = modalMain.find('.gallery-popup-top').get(0);
					let modalTitle = _this.find('.gallery-grid__content-box-title h2').html();
					if ( null !== modalTitle && '' !== modalTitle ) {
						let modalHeading = document.createElement('h2');
						modalHeading.innerHTML = modalTitle; //phpcs:ignore
						modalTop.appendChild(modalHeading);
					}
					let modalClose = document.createElement('span');
					modalClose.classList.add('close');
					modalTop.appendChild(modalClose);
					$('body').addClass('modal-open');
					if ( response.success && 0 < response.data.length ) {
						let sliderMain = modalMain.find('.gallery-main__slider').get(0);
						let sliderThumb = modalMain.find('.gallery-thumb__slider').get(0);
						let totalMedia = response.data.length;
						for ( let i = 0; i < totalMedia; i++ ) {
							let media = response.data[i];

							let mediaItem = document.createElement('div');
							mediaItem.classList.add('main-slid__item');

							let thumbItem = document.createElement('div');
							thumbItem.classList.add('thumb-item');

							if ('video' === media.type) {
								const video = document.createElement('video');
								video.setAttribute('controls', '');
								const source = document.createElement('source');
								source.src = media.media_url;
								source.type = media.mime_type;
								video.appendChild(source);
								mediaItem.appendChild(video);
							} else {
								const img = document.createElement('img');
								img.src = media.media_url;
								img.alt = media.alt;
								mediaItem.appendChild(img);
							}

							let thumbImg = document.createElement('img');
							thumbImg.src = media.thumbnail_url;
							thumbImg.alt = 'thumbnail-' + media.alt;
							thumbItem.appendChild(thumbImg);

							sliderMain.appendChild(mediaItem);
							sliderThumb.appendChild(thumbItem);
						}
						modalMain.addClass('active');

						$('.gallery-popup .gallery-main__slider').slick({
							autoplay: false,
							slidesToScroll: 1,
							slidesToShow: 1,
							arrows: true,
							dots: false,
							asNavFor: '.gallery-popup .gallery-thumb__slider',
						});
						  
						$('.gallery-popup .gallery-thumb__slider').slick({
							autoplay: false,
							slidesToShow: 4,
							slidesToScroll: 1,
							asNavFor: '.gallery-popup .gallery-main__slider',
							dots: true,
							focusOnSelect: true,
							variableWidth: true,
							arrows: false,
						});
						
						$('.gallery-popup .gallery-thumb__slider .slick-slide').removeClass('slick-active');						
						$('.gallery-popup .gallery-thumb__slider .slick-slide').eq(0).addClass('slick-active');

						$('.gallery-popup .gallery-main__slider').on('beforeChange', function (event, slick, currentSlide, nextSlide) {
							let mySlideNumber = nextSlide;
							$('.gallery-popup .gallery-thumb__slider .slick-slide').removeClass('slick-active');
							$('.gallery-popup .gallery-thumb__slider .slick-slide').eq(mySlideNumber).addClass('slick-active');
						});
					} else {
						const msg = response.data?.msg ? response.data.msg : 'No media found.';
						const error = document.createElement('p');
						error.classList.add('error-msg');
						error.innerText = msg;
						modalMain.find('.gallery-popup-content').get(0).appendChild(error);
						modalMain.addClass('active');
					}
				}
			});
		});

		$(document).on('click', '.gallery-popup .close', function() {
			$(this).parents('.gallery-popup').removeClass('active');
			if ( $(this).parents('.gallery-popup').find('.gallery-main__slider').hasClass('slick-initialized') ) {
				$(this).parents('.gallery-popup').find('.gallery-main__slider').slick('unslick');
				$(this).parents('.gallery-popup').find('.gallery-thumb__slider').slick('unslick');
				$(this).parents('.gallery-popup').find('.gallery-main__slider').empty();
				$(this).parents('.gallery-popup').find('.gallery-thumb__slider').empty();
			}			
			$(this).parents('.gallery-popup').find('.error-msg').remove();
			$(this).parents('.gallery-popup').find('.gallery-popup-top').empty();
			$('body').removeClass('modal-open');
		});
    });    

})( jQuery );
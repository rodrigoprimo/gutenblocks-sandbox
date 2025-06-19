( function ( $ ) {
	'use strict';

	$( document ).ready( function () {
		if ( $( '.wp-block-great-day-improvements-video-slider' ).length > 0 ) {
			$( document ).on(
				'click',
				'.wp-block-great-day-improvements-video-slider .video-details-wrapper .video-overlay',
				function () {
					$( this )
						.parents( '.wp-block-great-day-improvements-video-slider' )
						.find( '.video-slider-popups-wrap' )
						.html( '' ); // phpcs:ignore
					$( this )
						.parents( '.wp-block-great-day-improvements-video-slider' )
						.find( '.video-slider-popups-wrap' )
						.append( $( this ).siblings().clone() )
						.html();
					$( this )
						.parents( '.wp-block-great-day-improvements-video-slider' )
						.find( '.video-slider-popup' )
						.addClass( 'show-popup' );
					if (
						$( this )
							.parents( '.wp-block-great-day-improvements-video-slider' )
							.find( '.video-slider-popup iframe' ).length > 0
					) {
						let iframeUrl = $( this )
							.parents( '.wp-block-great-day-improvements-video-slider' )
							.find( '.video-slider-popup iframe' )
							.attr( 'src' );
						iframeUrl = iframeUrl.replace(
							'controls=0',
							'controls=1'
						);
						$( this )
							.parents( '.wp-block-great-day-improvements-video-slider' )
							.find( '.video-slider-popup iframe' )
							.attr( 'src', iframeUrl );
					} else if (
						$( this )
							.parents( '.wp-block-great-day-improvements-video-slider' )
							.find( '.video-slider-popup video' ).length > 0
					) {
						$( this )
							.parents( '.wp-block-great-day-improvements-video-slider' )
							.find( '.video-slider-popup video' )
							.attr( 'controls', '' );
						$( this )
							.parents( '.wp-block-great-day-improvements-video-slider' )
							.find( '.video-slider-popup video' )
							.removeAttr( 'muted' );
					}
				}
			);
			$( document ).on(
				'click',
				'.wp-block-great-day-improvements-video-slider .video-slider-popup .close-popup-section',
				function () {
					const $slider = $( this ).closest('.wp-block-great-day-improvements-video-slider');
					const $popupWrap = $slider.find( '.video-slider-popups-wrap' );
					$popupWrap.html(''); // Clear previous content
					$slider.find( '.video-slider-popup' ).removeClass( 'show-popup' );
					
					// Stop video playback when closing the popup
					const $video = $slider.find( '.video-slider-popup video' );
					if ($video.length > 0) {
						$video[0].pause(); // Pause the video
					}
					const $iframe = $slider.find( '.video-slider-popup iframe' );
					if ($iframe.length > 0) {
						let iframeUrl = $iframe.attr( 'src' );
						iframeUrl = iframeUrl.replace( '&autoplay=1', '' ); // Remove autoplay parameter
						$iframe.attr( 'src', iframeUrl ); // Reset iframe src
					}
				}
			);

			const $slider = $('.video-wrapper');
			if (!$slider.hasClass('slick-initialized')) {
				$slider.slick(
					{
						infinite: false,
						responsive: [
							{
							breakpoint: 991,
								settings: {
									slidesToShow: 2,
									slidesToScroll: 1,
									initialSlide: 2
								}
							},
							{
							breakpoint: 767,
								settings: {
									slidesToShow: 1,
									slidesToScroll: 1
								}
							}
						]
					}
				);
			}
		}
	} );
} )( jQuery );

/* eslint-disable no-unused-vars */
/**
 * File faq-block.js
 *
 * Click listeners for FAQ block.
 *
 * @param {jQuery} $
 */
( function ( $ ) {
	'use strict';

	$( document ).ready( function () {
		// Cool Gallery Video Play/Pause
		$( document ).on(
			'click',
			'.gdi_gallery .gdi_gallery__item .gdi_gallery__video-btn, .gdi_gallery .gallery_modal__container .gallery_modal__content .gdi_gallery__video-btn',
			function () {
				const _this = $( this );
				if (
					_this
						.parents( '.gdi_gallery' )
						.hasClass( 'has_gallery_modal' )
				) {
					const modalVideo = _this
						.parents( '.gdi_gallery' )
						.find(
							'.gallery_modal__content .gdi_gallery__video-btn'
						);
					modalVideo
						.toggleClass( 'is_playing' )
						.next( 'video' )
						.toggleClass( 'is_playing' );
					if ( modalVideo.hasClass( 'is_playing' ) ) {
						modalVideo.next( 'video' ).trigger( 'play' );
					} else {
						modalVideo.next( 'video' ).trigger( 'pause' );
					}
				} else {
					_this
						.toggleClass( 'is_playing' )
						.next( 'video' )
						.toggleClass( 'is_playing' );
					if ( _this.hasClass( 'is_playing' ) ) {
						_this.next( 'video' ).trigger( 'play' );
					} else {
						_this.next( 'video' ).trigger( 'pause' );
					}
				}
			}
		);

		$( '.gdi_gallery .gdi_gallery__item' ).each(
			function ( index, item ) {
				if ( $( this ).attr( 'data-embed' ) !== 'youtube' ) {
					return;
				}
				const iframe = $( this ).find( 'iframe' );
				iframe.attr(
					'src',
					iframe.attr( 'src' ) +
						'?rel=0&modestbranding=1&autohide=1&showinfo=0&controls=0'
				);
			}
		);
	} );

	// cool gallery block
	$( document ).on(
		'click',
		'.gdi_gallery .gdi_gallery__item',
		function () {
			const _this = $( this );
			const currentItem = _this.attr( 'data-item' );
			const currentGallery = _this
				.parents( '.gdi_gallery' )
				.find( '.gallery_modal__container' );
			const totalItems = currentGallery.find(
				'.gallery_modal__content'
			).length;
			currentGallery.addClass( 'active' );
			currentGallery
				.find(
					'.gallery_modal__content[data-modal-item="' +
						currentItem +
						'"]'
				)
				.addClass( 'active' )
				.siblings()
				.removeClass( 'active' );
			$( 'body' ).addClass( 'open-modal-body' );
			currentGallery
				.find( '.gallery_modal__item_total' )
				.text( totalItems );
			updatePageNumber( currentItem, currentGallery );
		}
	);
	$( document ).on(
		'click',
		'.gdi_gallery .gallery_modal__container .gallery_modal__close',
		function () {
			const _this = $( this );
			const currentGallery = _this
				.parents( '.gdi_gallery' )
				.find( '.gallery_modal__container' );
			currentGallery.removeClass( 'active' );
			$( 'body' ).removeClass( 'open-modal-body' );
			const modalVideo = currentGallery.find(
				'.gallery_modal__content .gdi_gallery__video-btn'
			);
			modalVideo
				.removeClass( 'is_playing' )
				.next( 'video' )
				.removeClass( 'is_playing' );
			modalVideo.next( 'video' ).trigger( 'pause' );
		}
	);
	$( document ).on(
		'click',
		'.gdi_gallery .gallery_modal__container',
		function ( e ) {
			// eslint-disable-next-line @wordpress/no-unused-vars-before-return
			const _this = $( this );
			const target = $( e.target );
			if (
				target.parents( '.gallery_modal__wrapper' ).length === 1 ||
				target.hasClass( 'gallery_modal__wrapper' )
			) {
				return;
			}
			$( this ).removeClass( 'active' );
			$( 'body' ).removeClass( 'open-modal-body' );
			const modalVideo = _this.find(
				'.gallery_modal__content .gdi_gallery__video-btn'
			);
			modalVideo
				.removeClass( 'is_playing' )
				.next( 'video' )
				.removeClass( 'is_playing' );
			modalVideo.next( 'video' ).trigger( 'pause' );
		}
	);
	$( document ).on(
		'click',
		'.gdi_gallery .gallery_modal__container .gallery_modal__navleft',
		function () {
			const _this = $( this );
			const currentGallery = _this
				.parents( '.gdi_gallery' )
				.find( '.gallery_modal__container' );
			const activeItem = _this
				.parents( '.gallery_modal__container' )
				.find( '.gallery_modal__body .gallery_modal__content.active' );
			const currentItem = activeItem.prev().attr( 'data-modal-item' );
			activeItem
				.prev()
				.addClass( 'active' )
				.siblings()
				.removeClass( 'active' );
			updatePageNumber( currentItem, currentGallery );
		}
	);
	$( '.gallery_modal__navright' ).on( 'click', function () {
		const _this = $( this );
		const currentGallery = _this
			.parents( '.gdi_gallery' )
			.find( '.gallery_modal__container' );
		const activeItem = _this
			.parents( '.gallery_modal__container' )
			.find( '.gallery_modal__body .gallery_modal__content.active' );
		const currentItem = activeItem.next().attr( 'data-modal-item' );
		activeItem
			.next()
			.addClass( 'active' )
			.siblings()
			.removeClass( 'active' );
		updatePageNumber( currentItem, currentGallery );
	} );

	// update cool gallery modal page no.
	function updatePageNumber( currentItem, currentGallery ) {
		const pageDisplay = $( '.gallery_modal__item_current' );
		const arrowLeft = $( '.gallery_modal__navleft' );
		const arrowRight = $( '.gallery_modal__navright' );
		const totalItems = currentGallery.find(
			'.gallery_modal__content'
		).length;
		pageDisplay.text( parseInt( currentItem ) + 1 );
		if ( currentItem < 1 ) {
			arrowLeft.addClass( 'disabled' );
		} else {
			arrowLeft.removeClass( 'disabled' );
		}

		if ( currentItem === totalItems - 1 ) {
			arrowRight.addClass( 'disabled' );
		} else {
			arrowRight.removeClass( 'disabled' );
		}
	}
} )( jQuery );

/* eslint-disable react-hooks/exhaustive-deps */
/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-block-editor/
 */
import {
	MediaUpload,
	MediaUploadCheck,
	InspectorControls,
	useBlockProps,
} from '@wordpress/block-editor';

/**
 * React hook that is used to mark the components element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/components/
 */
import {
	PanelBody,
	Button,
	ToggleControl,
	Tooltip,
	TextareaControl,
} from '@wordpress/components';

/**
 * React hook that is used to mark the packages element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-element/
 */
import { WPElement, useEffect, Fragment } from '@wordpress/element';
import clsx from 'clsx';
import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @param {Object}   root0               - The root object.
 * @param {Object}   root0.attributes    - The attributes of the root object.
 * @param {Function} root0.setAttributes - Function to set the attributes.
 * @param {string}   root0.clientId      - The client ID.
 * @param {string}   root0.className     - The class name.
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#edit
 *
 * @return {WPElement} Element to render.
 */
export default function Edit( {
	attributes,
	setAttributes,
	className,
	clientId,
} ) {
	const {
		// eslint-disable-next-line no-unused-vars
		blockID,
		layout,
		galleryItems,
		videoControls,
		videoAutoPlay,
		videoLoop,
		videoMuted,
		customPlayerIcon,
		videoBtnGradient,
		styleLayout,
		modalToggle,
		captionToggle,
	} = attributes;

	useEffect( () => {
		if ( 0 === galleryItems.length ) {
			initList();
		}
		playPauseVideo();
	}, [] );

	const initList = () => {
		setAttributes( {
			galleryItems: [
				{
					index: 0,
					mediaType: '',
					mediaMime: '',
					mediaID: '',
					mediaURL: '',
					mediaAlt: '',
					mediaWidth: '',
					mediaHeight: '',
					mediaEmbedCode: '',
					mediaCaption: '',
				},
				{
					index: 1,
					mediaType: '',
					mediaMime: '',
					mediaID: '',
					mediaURL: '',
					mediaAlt: '',
					mediaWidth: '',
					mediaHeight: '',
					mediaEmbedCode: '',
					mediaCaption: '',
				},
				{
					index: 2,
					mediaType: '',
					mediaMime: '',
					mediaID: '',
					mediaURL: '',
					mediaAlt: '',
					mediaWidth: '',
					mediaHeight: '',
					mediaEmbedCode: '',
					mediaCaption: '',
				},
				{
					index: 3,
					mediaType: '',
					mediaMime: '',
					mediaID: '',
					mediaURL: '',
					mediaAlt: '',
					mediaWidth: '',
					mediaHeight: '',
					mediaEmbedCode: '',
					mediaCaption: '',
				},
			],
		} );
	};

	const playPauseVideo = () => {
		jQuery( document ).on(
			'click',
			'#gdi_gallery_' +
				clientId +
				' .gdi_gallery__item .gdi_gallery__video-btn',
			function () {
				jQuery( this )
					.toggleClass( 'is_playing' )
					.next( 'video' )
					.toggleClass( 'is_playing' );
				if ( jQuery( this ).hasClass( 'is_playing' ) ) {
					jQuery( this ).next( 'video' ).trigger( 'play' );
				} else {
					jQuery( this ).next( 'video' ).trigger( 'pause' );
				}
			}
		);
	};

	setAttributes( { blockID: `block-${ clientId }` } );

	const classes = clsx(
		className,
		'gdi_gallery',
		modalToggle && 'has_gallery_modal'
	);

	const layoutClass = clsx( styleLayout, 'gdi_gallery__main' );

	const playPauseClasses = clsx(
		'gdi_gallery__video-btn',
		'dashicons',
		videoAutoPlay && videoMuted ? 'is_playing' : '',
		videoBtnGradient
	);

	const galleryItemsList = galleryItems.map( ( data, index ) => {
		if ( 0 < index && 'layout-2' === styleLayout ) {
			return null;
		}
		return (
			<div
				key={ index }
				className="gdi_gallery__item"
				data-embed={ data.mediaType ? data.mediaType : false }
			>
				<div className="gdi_gallery__item-inner">
					{ ! data.mediaURL ? (
						<div className="gdi_gallery__media">
							<div>
								{ ! data.mediaEmbedCode && (
									<MediaUploadCheck>
										<MediaUpload
											onSelect={ ( item ) => {
												const arrayCopy = [
													...galleryItems,
												];
												arrayCopy[ index ].mediaType =
													item.type;
												arrayCopy[ index ].mediaMime =
													item.mime;
												arrayCopy[ index ].mediaID =
													item.id;
												arrayCopy[ index ].mediaURL =
													item.url;
												arrayCopy[ index ].mediaAlt =
													item.alt;
												arrayCopy[ index ].mediaWidth =
													item.width;
												arrayCopy[ index ].mediaHeight =
													item.height;
												arrayCopy[
													index
												].mediaEmbedCode = '';
												arrayCopy[
													index
												].mediaCaption = item.caption;
												setAttributes( {
													galleryItems: arrayCopy,
												} );
											} }
											type={ [ 'image', 'video' ] }
											value={ data.mediaURL }
											render={ ( { open } ) => (
												<div className="upload-button-wrap">
													<Button
														onClick={ open }
														className="button"
													>
														Select Media
													</Button>
												</div>
											) }
										/>
									</MediaUploadCheck>
								) }
								<TextareaControl
									label={ __( 'Embed Code' ) }
									value={ data.mediaEmbedCode }
									onChange={ ( embedCode ) => {
										const arrayCopy = [ ...galleryItems ];
										arrayCopy[ index ].mediaType =
											'youtube';
										arrayCopy[ index ].mediaMime = '';
										arrayCopy[ index ].mediaID = '';
										arrayCopy[ index ].mediaURL = '';
										arrayCopy[ index ].mediaAlt = '';
										arrayCopy[ index ].mediaWidth = '';
										arrayCopy[ index ].mediaHeight = '';
										arrayCopy[ index ].mediaEmbedCode =
											embedCode;
										arrayCopy[ index ].mediaCaption = '';
										setAttributes( {
											galleryItems: arrayCopy,
										} );
									} }
									className="embed-field"
								/>
							</div>
						</div>
					) : (
						<div className="gdi_gallery__media image-preview image-controle-visible-hover">
							<div className="image-controls small-icons icon-top-right-fixed">
								<MediaUploadCheck>
									<MediaUpload
										onSelect={ ( item ) => {
											const arrayCopy = [
												...galleryItems,
											];
											arrayCopy[ index ].mediaType =
												item.type;
											arrayCopy[ index ].mediaMime =
												item.mime;
											arrayCopy[ index ].mediaID =
												item.id;
											arrayCopy[ index ].mediaURL =
												item.url;
											arrayCopy[ index ].mediaAlt =
												item.alt;
											arrayCopy[ index ].mediaWidth =
												item.width;
											arrayCopy[ index ].mediaHeight =
												item.height;
											arrayCopy[ index ].mediaEmbedCode =
												'';
											arrayCopy[ index ].mediaCaption =
												item.caption;
											setAttributes( {
												galleryItems: arrayCopy,
											} );
										} }
										allowedTypes={ [ 'image', 'video' ] }
										value={ data.mediaID }
										render={ ( { open } ) => {
											return (
												<Tooltip
													text={ __( 'Edit Media' ) }
												>
													<i
														className="dashicons dashicons-edit edit-image"
														role="button"
														tabIndex={ 0 }
														aria-label={ __(
															'Edit image',
															'great-day-improvements'
														) }
														onClick={ open }
														onKeyDown={ (
															event
														) => {
															if (
																event.key ===
																	'Enter' ||
																event.key ===
																	' '
															) {
																event.preventDefault();
																open();
															}
														} }
													></i>
												</Tooltip>
											);
										} }
									/>
								</MediaUploadCheck>
								<Tooltip text={ __( 'Remove Media' ) }>
									<i
										className="dashicons dashicons-no-alt remove-image"
										role="button"
										tabIndex={ 0 }
										aria-label={ __(
											'Remove image',
											'great-day-improvements'
										) }
										onClick={ () => {
											const arrayCopy = [
												...galleryItems,
											];
											arrayCopy[ index ] = {
												...arrayCopy[ index ],
												mediaType: '',
												mediaMime: '',
												mediaID: '',
												mediaURL: '',
												mediaAlt: '',
												mediaWidth: '',
												mediaHeight: '',
												mediaEmbedCode: '',
												mediaCaption: '',
											};
											setAttributes( {
												galleryItems: arrayCopy,
											} );
										} }
										onKeyDown={ ( event ) => {
											if (
												event.key === 'Enter' ||
												event.key === ' '
											) {
												event.preventDefault();
												// Trigger the onClick handler
												const arrayCopy = [
													...galleryItems,
												];
												arrayCopy[ index ] = {
													...arrayCopy[ index ],
													mediaType: '',
													mediaMime: '',
													mediaID: '',
													mediaURL: '',
													mediaAlt: '',
													mediaWidth: '',
													mediaHeight: '',
													mediaEmbedCode: '',
													mediaCaption: '',
												};
												setAttributes( {
													galleryItems: arrayCopy,
												} );
											}
										} }
									></i>
								</Tooltip>
							</div>
							{ 'video' === data.mediaType ? (
								<Fragment>
									{ ! videoControls && customPlayerIcon && (
										<button
											className={ playPauseClasses }
										></button>
									) }
									<video
										className={
											videoAutoPlay && videoMuted
												? 'is_playing'
												: false
										}
										autoPlay={ videoAutoPlay }
										loop={ videoLoop }
										muted={ videoMuted }
										controls={ videoControls }
										src={ data.mediaURL }
										type={ data.mediaMime }
									></video>
								</Fragment>
							) : (
								data.mediaURL && (
									<img
										width={ data.mediaWidth }
										height={ data.mediaHeight }
										src={ data.mediaURL }
										alt={ data.mediaAlt }
										data-src={ data.mediaURL }
									/>
								)
							) }
						</div>
					) }
				</div>
			</div>
		);
	} );

	const blockProps = useBlockProps( {
		className: classes,
	} );

	return (
		<Fragment>
			<InspectorControls>
				<div className="great-day-improvements-block-sidebar">
					<PanelBody title={ __( 'Styles' ) } initialOpen={ true }>
						<div className="inspector-field inspector-field-alignment">
							<label
								htmlFor="columns-position"
								className="inspector-mb-0"
							>
								{ __( 'Columns Position', 'great-day-improvements' ) }
							</label>
							<div className="inspector-field-button-list inspector-field-button-list-fluid">
								<Tooltip
									text={ __( 'Multiple Media', 'great-day-improvements' ) }
								>
									<button
										className={
											'inspector-button ' +
											( 'layout-1' === styleLayout &&
												'active' )
										}
										onClick={ () => {
											setAttributes( {
												styleLayout: 'layout-1',
											} );
										} }
									>
										<span className="dashicons dashicons-layout"></span>
									</button>
								</Tooltip>
								<Tooltip
									text={ __( 'Single Media', 'great-day-improvements' ) }
								>
									<button
										className={
											'inspector-button ' +
											( 'layout-2' === styleLayout &&
												'active' )
										}
										onClick={ () => {
											setAttributes( {
												styleLayout: 'layout-2',
											} );
										} }
									>
										<span className="dashicons dashicons-format-image"></span>
									</button>
								</Tooltip>
							</div>
						</div>
					</PanelBody>
					{ 'layout-1' === styleLayout && (
						<PanelBody
							title={ __( 'Gallery Settings' ) }
							initialOpen={ false }
						>
							<ToggleControl
								label={ __( 'Enable Popup?' ) }
								checked={ modalToggle }
								onChange={ ( value ) =>
									setAttributes( { modalToggle: value } )
								}
							/>
							{ modalToggle && (
								<ToggleControl
									label={ __( 'Enable Caption?' ) }
									help={ __(
										'Enable media attachment caption in popup.'
									) }
									checked={ captionToggle }
									onChange={ ( value ) =>
										setAttributes( {
											captionToggle: value,
										} )
									}
								/>
							) }
						</PanelBody>
					) }
					<PanelBody
						title={ __( 'Video Settings' ) }
						initialOpen={ false }
					>
						<label
							htmlFor="gallery-video"
							className="gdi-gallery-video-label"
						>
							{ __(
								'( Only available with videos which are selected from Wordpress Media. Not available for embeded videos. )'
							) }
						</label>
						{ /* <ToggleControl
								label={__( 'Autoplay' )}
								checked={videoAutoPlay}
								onChange={videoAutoPlay=>{
									setAttributes({videoAutoPlay});
								}}
							/>
							<ToggleControl
								label={__( 'Loop' )}
								checked={videoLoop}
								onChange={videoLoop=>{
									setAttributes({videoLoop});
								}}
							/>
							<ToggleControl
								label={__( 'Muted' )}
								checked={videoMuted}
								onChange={videoMuted=>{
									setAttributes({videoMuted});
								}}
							/>*/ }
						<ToggleControl
							label={ __( 'Controls' ) }
							checked={ videoControls }
							onChange={ ( value ) => {
								setAttributes( { videoControls: value } );
							} }
						/>
						{ /* { ! videoControls && (
							<Fragment>
								<ToggleControl
									label={ __( 'Custom Play/Pause?' ) }
									checked={ customPlayerIcon }
									onChange={ ( customPlayerIcon ) => {
										setAttributes( { customPlayerIcon } );
									} }
								/>
							</Fragment>
						) } */ }
					</PanelBody>
				</div>
			</InspectorControls>
			<div { ...blockProps }>
				<div className={ `container-${ layout }` }>
					<div className={ layoutClass }>{ galleryItemsList }</div>
				</div>
			</div>
		</Fragment>
	);
}

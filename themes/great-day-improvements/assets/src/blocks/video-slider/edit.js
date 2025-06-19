import Slider from 'react-slick';
import { __ } from '@wordpress/i18n';
import {
	InspectorControls,
	MediaUpload,
	useBlockProps,
} from '@wordpress/block-editor';
import {
	Button,
	FormToggle,
	PanelBody,
	PanelRow,
	SelectControl,
	Tooltip,
	TextControl,
	RangeControl,
} from '@wordpress/components';
import { Fragment, useEffect, useState } from '@wordpress/element';
import './editor.scss';
import clsx from 'clsx';

export default function Edit( { attributes, setAttributes, className } ) {
	const { dataArray, displayAutoslide, displayDots, displayArrows, slideToShow } = attributes;
	const [isEditMode, setIsEditMode] = useState(true); // State for edit/preview mode

	useEffect( () => {
		if ( !dataArray || dataArray.length === 0 ) {
			initList();
		}
	}, [] );

	const initList = () => {
		setAttributes( {
			dataArray: [
				{
					index: 0,
					mediaurl: '',
					youtubeurl: '',
					videotype: 'media-upload',
					media: '',
					mediaId: '',
					mediaAlt: '',
				},
			],
		} );
	};

	const addNewItem = () => {
		const newIndex = dataArray.length;
		setAttributes( {
			dataArray: [
				...dataArray,
				{
					index: newIndex,
					mediaurl: '',
					youtubeurl: '',
					videotype: 'media-upload',
					media: '',
					mediaId: '',
					mediaAlt: '',
				},
			],
		} );
	};

	const settings = {
		slidesToShow: slideToShow,
		slidesToScroll: slideToShow,
		autoplay: displayAutoslide,
		arrows: displayArrows,
		dots: displayDots,
		infinite: false
	};

	const updateVideoType = ( index, videotype ) => {
		const newObject = { ...dataArray[index], videotype };
		const blockDetails = [ ...dataArray ];
		blockDetails[index] = newObject;
		setAttributes( { dataArray: blockDetails } );
	};

	const handleYoutubeUrlChange = ( index, youtubeurl ) => {
		const newObject = { ...dataArray[index], youtubeurl };
		const blockDetails = [ ...dataArray ];
		blockDetails[index] = newObject;
		setAttributes( { dataArray: blockDetails } );
	};

	const handleMediaUrlChange = ( index, mediaurl ) => {
		const newObject = { ...dataArray[index], mediaurl };
		const blockDetails = [ ...dataArray ];
		blockDetails[index] = newObject;
		setAttributes( { dataArray: blockDetails } );
	};

	const DataArrayList = dataArray.map( ( product, index ) => (
		<div className='wrapper__item mdprime-sidebar show-items-hover-wrap' key={ index }>
			{ isEditMode && (
				<div className='item-action-wrap show-items-hover'>
					<Tooltip text={ __( 'Remove Item', 'great-day-improvements' ) }>
						<i
							className='remove-item dashicons dashicons-no-alt'
							role='button'
							tabIndex={ 0 }
							onClick={ () => {
								const toDelete = confirm( __( 'Are you sure you want to delete this item?', 'great-day-improvements' ) );
								if ( toDelete ) {
									const newObject = [ ...dataArray ];
									newObject.splice( index, 1 );
									setAttributes( { dataArray: newObject } );
								}
							} }
							onKeyDown={ ( e ) => {
								if ( e.key === 'Enter' || e.key === ' ' ) {
									e.preventDefault();
									const toDelete = confirm( __( 'Are you sure you want to delete this item?', 'great-day-improvements' ) );
									if ( toDelete ) {
										const newObject = [ ...dataArray ];
										newObject.splice( index, 1 );
										setAttributes( { dataArray: newObject } );
									}
								}
							} }
							aria-label='Remove item'
						></i>
					</Tooltip>
				</div>
			) }
			<div className='wrapper__box-inner'>
 <div className='video-details-wrapper' style={ { textAlign: 'center' } }>
					<div className='video-data-edit'>
						{ isEditMode && (
							<SelectControl
								label={ __( 'Select Video Type', 'great-day-improvements' ) }
								value={ product.videotype }
								options={ [
									{ label: 'Media Upload Video', value: 'media-upload' },
									{ label: 'Youtube Video', value: 'youtube' },
								] }
								onChange={ ( videotype ) => updateVideoType( index, videotype ) }
							/>
						) }
						{ product.videotype === 'youtube' && (
							<>
								{ isEditMode && (
									<TextControl
										placeholder="Enter youtube video URL"
										value={ product.youtubeurl }
										className="video-item-url"
										onChange={ ( youtubeurl ) => handleYoutubeUrlChange( index, youtubeurl ) }
									/>
								) }
								{ product.youtubeurl && (
									<iframe
										src={ product.youtubeurl.replace( 'watch?v=', 'embed/' ) + '?controls=0' }
										data-src={ product.youtubeurl + '?enablejsapi=1&controls=0&rel=0' }
										title="video"
									></iframe>
								) }
							</>
						) }
					</div>

					{ product.videotype === 'media-upload' && product.mediaurl && (
						<div className="image-preview image-controle-visible-hover">
							<video muted loop className="self-media">
								<source src={ product.mediaurl } type="video/mp4" />
							</video>
							{ isEditMode && (
								<div className="item-action-wrap image-controls small-icons icon-center-fixed">
									<Tooltip text={ __( 'Remove Video' ) }>
										<i
											className="dashicons dashicons-no-alt remove-image"
											role="button"
											tabIndex={ 0 }
											onClick={ () => handleMediaUrlChange( index, '' ) }
											onKeyDown={ ( e ) => {
												if ( e.key === 'Enter' || e.key === ' ' ) {
													e.preventDefault();
													handleMediaUrlChange( index, '' );
												}
											} }
											aria-label="Remove image"
										></i>
									</Tooltip>
								</div>
							) }
						</div>
					) }
					{ product.videotype === 'media-upload' && !product.mediaurl && isEditMode && (
						<MediaUpload
							onSelect={ ( newmedia ) => handleMediaUrlChange( index, newmedia.url ) }
							allowedTypes={ [ 'video' ] }
							value={ product.mediaurl }
							render={ ( { open } ) => (
								<Button onClick={ open } className="components-button button button-large">
									<i className="upload"></i>{ ' ' }
									Upload video
								</Button>
							) }
						/>
					) }
				</div>
			</div>
		</div>
	));

	const blockProps = useBlockProps( {
		className: clsx( className ),
	} );

	return (
		<Fragment>
			<InspectorControls>
				<PanelBody title={ __( 'Video Slider Settings', 'great-day-improvements' ) }>
					<RangeControl
						label={__("Slide To Show", "great-day-improvements")}
						value={slideToShow}
						onChange={(slideToShow) => setAttributes({ slideToShow })}
						min={2}
						max={4}
					/>
					<PanelRow>
						<label htmlFor="Display Mode">
							{ __( 'Autoslide', 'great-day-improvements' ) }
						</label>
						<FormToggle
							label="auto"
							checked={ displayAutoslide }
							onChange={ () => setAttributes( { displayAutoslide: !displayAutoslide } ) }
						/>
					</PanelRow>
					<PanelRow>
						<label htmlFor="Display Mode">
							{ __( 'Dots Visibility', 'great-day-improvements' ) }
						</label>
						<FormToggle
							checked={ displayDots }
							onChange={ () => setAttributes( { displayDots: !displayDots } ) }
						/>
					</PanelRow>
					<PanelRow>
						<label htmlFor="Display Mode">
							{ __( 'Arrows Visibility', 'great-day-improvements' ) }
						</label>
						<FormToggle checked={ displayArrows }
							onChange={ () => setAttributes( { displayArrows: !displayArrows } ) }
						/>
					</PanelRow>
				</PanelBody>
			</InspectorControls>
			<div { ...blockProps }>
				<div className="video-section">
					<div className="video-wrapper">
						{isEditMode ? (
							DataArrayList
						) : (
							<Slider { ...settings }>{ DataArrayList }</Slider>
						)}
					</div>
					{ isEditMode && (
						<div
							className="add-item-wrap"
							role="button"
							tabIndex={ 0 }
							onClick={ addNewItem }
							onKeyDown={ ( e ) => {
								if ( e.key === 'Enter' || e.key === ' ' ) {
									e.preventDefault();
									addNewItem();
								}
							} }
							aria-label="Add new item"
						>
							<Tooltip text={ __( 'Add New Item', 'great-day-improvements' ) }>
								<i className="add-new-item dashicons dashicons-plus"></i>
							</Tooltip>
						</div>
					)}
					<Button
						className="toggle-mode-button components-button is-primary edit-preview-btn"
						onClick={() => setIsEditMode(!isEditMode)}
					>
						{isEditMode ? __('Switch to Preview Mode', 'great-day-improvements') : __('Switch to Edit Mode', 'great-day-improvements')}
					</Button>
				</div>
			</div>
		</Fragment>
	);
}
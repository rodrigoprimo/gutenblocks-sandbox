/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/anchor-has-content */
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
	RichText,
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
	useBlockProps,
	PanelColorSettings,
} from '@wordpress/block-editor';

/**
 * React hook that is used to mark the components element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/components/
 */
import {
	PanelBody,
	Button,
	Tooltip,
	ToggleControl,
	TextControl,
} from '@wordpress/components';

import React, { useRef } from 'react';

/**
 * React hook that is used to mark the packages element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-element/
 */
import { WPElement, useEffect, Fragment, useState } from '@wordpress/element';

import clsx from 'clsx';
import './editor.scss';

import Slider from "react-slick";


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
export default function Edit({
	attributes,
	setAttributes,
	clientId,
	isSelected,
	className,
}) {
	const {
		blockID,
		heading,
		showHeading,
		headingColor,
		boxBgColor,
		yearCard,
		titleColor,
		titleActiveColor,
		bulletsColor,
		bulletsActiveColor,
		descColor,
		htmlAnchor,
		iconColor
	} = attributes;
	setAttributes({ blockID: `block-${clientId}` });

	const classes = clsx(
		className, 
		'history-timeline-section',
		boxBgColor && 'has_bg_color'
 	);

	const headingStyle = {};
	headingColor && (headingStyle.color = headingColor);

	const titleStyle = {};
	titleColor && (titleStyle.color = titleColor);

	const descStyle = {};
	descColor && (descStyle.color = descColor);
	

	const blockStyle = {
		"--timeline-title-active-color": titleActiveColor || "var(--wp--preset--color--secondary)",
		"--timeline-title-dots-color": bulletsColor || "#a7a7a7",
		"--timeline-title-active-dots-color": bulletsActiveColor || "var(--wp--preset--color--secondary)",
		"--timeline-slider-icons-color": iconColor || "var(--wp--preset--color--orange)"
	};
	if (boxBgColor) {
		blockStyle.backgroundColor = boxBgColor;
	}

	const blockProps = useBlockProps({
		className: classes,
		style: blockStyle
	});

	
   const addNewItem = () => {
	   const attr = {
			image: {},
			yearTitle: '',
			description: '',
	   };
	   setAttributes( {
		   yearCard: [ ...yearCard, attr ],
	   } );
	   console.log(yearCard.length);

	   sliderRef1.slickGoTo(yearCard.length);
	   sliderRef2.slickGoTo(yearCard.length);
   }

   /**
	* Change item order in array
	*
	* @param {number} oldIndex
	* @param {number} newIndex
	*/
   const moveItem = ( oldIndex, newIndex ) => {
	   const arrayCopy = [ ...yearCard ];
	   arrayCopy[ oldIndex ] = yearCard[ newIndex ];
	   arrayCopy[ newIndex ] = yearCard[ oldIndex ];

	   setAttributes( {
		   yearCard: arrayCopy,
	   } );
   }

	const initList = () => {
		setAttributes( {
			yearCard: [
				{
					image: {},
					yearTitle: '',
					description: '',
				},
			],
		} );
	}


	const [nav1, setNav1] = useState(null);
	const [nav2, setNav2] = useState(null);
	let sliderRef1 = useRef(null);
	let sliderRef2 = useRef(null);

	useEffect(() => {

		if ( 0 === yearCard.length ) {
			initList();
		}

		setNav1(sliderRef1);
		setNav2(sliderRef2);

	}, []);

	const [currentIndex, setCurrentIndex] = useState(0);

	const handleAfterChange = (index) => {
		setCurrentIndex(index);
    };

	const settings = {
		afterChange: handleAfterChange,
		slidesToShow: 5,
        slidesToScroll: 1,
        speed: 0,
        //focusOnSelect: true,
        centerMode: false,
        infinite: false,
		arrows: true,
		dots: false,
	};

	let mapDescSliderSettings = {
        draggable: false,
		slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        fade: true,
        draggable: false,
			
	}

	const yearCardItems = yearCard?.map( ( data, index ) => {
		return (
			<div
				className="history-timeline-year__item show-items-hover-wrap"
				key={`item-${index}`}
			>
				<div className='history-timeline-bullet' style={titleStyle}>
						<RichText
							tagName="span"
							value={ data.title }
							placeholder={ __( 'Title', 'great-day-improvements' ) }
							// style={titleStyle}
							onChange={ ( title ) => {
								const arrayCopy = [ ...yearCard ];
								arrayCopy[ index ].title = title;
								setAttributes( {
									yearCard: arrayCopy,
								} );
							} }
							onClick={() => {
								setCurrentIndex(index);
								if (sliderRef1) {
									sliderRef1.slickGoTo(index);
								}
							}}
						/>
				</div>
				<div className="item-action-wrap small-icons">
					<div className="move-item">
						{ 0 < index && (
							<Tooltip text={ __( 'Move Left', 'great-day-improvements' ) }>
								<i
									className="dashicons dashicons-arrow-left-alt2"
									onClick={ () =>
										moveItem(
											index,
											index - 1
										)
									}
								></i>
							</Tooltip>
						) }
						{ index + 1 < yearCard.length && (
							<Tooltip text={ __( 'Move Right', 'great-day-improvements' ) }>
								<i
									className="dashicons dashicons-arrow-right-alt2"
									onClick={ () =>
										moveItem(
											index,
											index + 1
										)
									}
								></i>
							</Tooltip>
						) }
					</div>
					<Tooltip text={ __( 'Remove Item', 'great-day-improvements' ) }>
						<i
							className="dashicons dashicons-no-alt remove-item"
							onClick={ () => {
								const toDelete = confirm(
									__(
										'Are you sure you want to delete this item?', 'great-day-improvements'
									)
								);
								if ( true === toDelete ) {
									let arrayCopy = [...yearCard];
									arrayCopy.splice(index, 1);
									setAttributes({ yearCard: arrayCopy });
								}
							} }
						></i>
					</Tooltip>
				</div>
			</div>
		);
	} );

	const yearCardDesc = yearCard?.map ( (data, index)  => {

		return (
			<div className='history-timeline--map-desc_wrapper'>
				<div className="history-timeline-year--map-image">
					{ ! data.image?.url && (
						<div className="image-select-wrap">
							<MediaUploadCheck>
								<MediaUpload
									onSelect={ ( media ) => {
										const arrayCopy = [
											...yearCard,
										];
										const tempImage = {
											id: media.id,
											url: media.url,
											alt: media.alt || media.title,
											width: media.width,
											height: media.height,
										}
										arrayCopy[ index ].image = tempImage;
										setAttributes( {
											yearCard:
												arrayCopy,
										} );
									} }
									allowedTypes={ [ 'image' ] }
									value={ data.image?.id }
									render={ ( { open } ) => (
										<Button
											onClick={ open }
											className="button"
										>
											{ __(
												'Select Image',
												'great-day-improvements'
											) }
										</Button>
									) }
								/>
							</MediaUploadCheck>
						</div>
					) }
					{ data.image?.url && (
						<div className="image-preview image-controle-visible-hover">
							<div className="image-controls icon-center-fixed small-icons">
								<MediaUploadCheck>
									<MediaUpload
										onSelect={ ( media ) => {
											const arrayCopy = [
												...yearCard,
											];
											const tempImage = {
												id: media.id,
												url: media.url,
												alt: media.alt || media.title,
												width: media.width,
												height: media.height,
											}
											arrayCopy[ index ].image = tempImage;
											setAttributes( {
												yearCard:
													arrayCopy,
											} );
										} }
										allowedTypes={ [ 'image' ] }
										value={ data.image.id }
										render={ ( { open } ) => (
											<Tooltip
												text={ __(
													'Replace Image', 'great-day-improvements'
												) }
											>
												<i
													onClick={ open }
													icon="edit"
													className="dashicon dashicons dashicons-edit edit-image edit-img-btn"
												></i>
											</Tooltip>
										) }
									/>
									<Tooltip
										text={ __(
											'Remove image', 'great-day-improvements'
										) }
									>
										<i
											className="dashicon dashicons dashicons-no-alt remove-image remove-img-btn"
											onClick={ () => {
												const arrayCopy = [
													...yearCard,
												];
												const tempImage = {
													id: '',
													url: '',
													alt: '',
													width: '',
													height: '',
												}
												arrayCopy[ index ].image = tempImage;
												setAttributes( {
													yearCard:
														arrayCopy,
												} );
											} }
											icon="remove"
										></i>
									</Tooltip>
								</MediaUploadCheck>
							</div>
							<img
								src={ data.image.url }
								alt={ data.image.alt }
								width={ data.image.width }
								height={ data.image.height }
							/>
						</div>
					) }
				</div>
				<div className="history-timeline-year--description">
					
					<RichText
						value={data.description}
						tagName="p"
						placeholder={__('Enter Description', 'great-day-improvements')}
						//style={descStyle}
						onChange={ ( description ) => {
							const arrayCopy = [ ...yearCard ];
							arrayCopy[ index ].description = description;
							setAttributes( {
								yearCard: arrayCopy,
							} );
						} }
						style={descStyle}
					/>
				</div>
			</div>
		)

	} );

	return (
		<Fragment>
			<InspectorControls>
				<div className="great-day-improvements-block-sidebar">
				<PanelBody
						title={__('Hide/show Settings', 'great-day-improvements')}
						initialOpen={true}
					>
						<ToggleControl
							label={__('Show Heading', 'great-day-improvements')}
							checked={showHeading}
							onChange={(value) =>
								setAttributes({ showHeading: value })
							}
						/>
					</PanelBody>
					<PanelBody
						title={__("Anchor Settings", "great-day-improvements")}
						initialOpen={false}
					>
						<TextControl
						label={__("HTML anchor", "great-day-improvements")}
						type="string"
						value={htmlAnchor}
						onChange={(value) => setAttributes({ htmlAnchor: value })}
						/>
						<p
						className="components-base-control__help"
						style={{ fontStyle: "normal" }}
						>
						{__(
							"Enter a word or two — without spaces — to make a unique web address just for this block, called an “anchor”. Then, you’ll be able to link directly to this section of your page. ",
							"great-day-improvements"
						)}
						<a
							href="https://wordpress.org/documentation/article/page-jumps/"
							target="_blank"
							rel="noopener noreferrer"
						>
							{__("Learn more about anchors", "great-day-improvements")}
						</a>
						</p>
					</PanelBody>
				</div>
			</InspectorControls>
			<InspectorControls group="styles">
				<div className="great-day-improvements-block-sidebar">
					<PanelColorSettings
						title={__('Color Settings', 'great-day-improvements')}
						colorSettings={[
							{
								value: headingColor,
								onChange: (value) => {
									setAttributes({ headingColor: value });
								},
								label: __('Heading Color', 'great-day-improvements'),
							},
							{
								value: boxBgColor,
								onChange: (value) => {
									setAttributes({ boxBgColor: value });
								},
								label: __('Box Background Color', 'great-day-improvements'),
							},
							{
								value: titleColor,
								onChange: (value) => {
									setAttributes({ titleColor: value });
								},
								label: __('Title Color', 'great-day-improvements'),
							},
							{
								value: titleActiveColor,
								onChange: (value) => {
									setAttributes({ titleActiveColor: value });
								},
								label: __('Title Active Color', 'great-day-improvements'),
							},
							{
								value: bulletsColor,
								onChange: (value) => {
									setAttributes({ bulletsColor: value });
								},
								label: __('Title dots Color', 'great-day-improvements'),
							},
							{
								value: bulletsActiveColor,
								onChange: (value) => {
									setAttributes({ bulletsActiveColor: value });
								},
								label: __('Title Active dots Color', 'great-day-improvements'),
							},
							{
								value: descColor,
								onChange: (value) => {
									setAttributes({ descColor: value });
								},
								label: __('Desc Color', 'great-day-improvements'),
							},
							{
								value: iconColor,
								onChange: (value) => {
									setAttributes({ iconColor: value });
								},
								label: __('Slider Arrows and Dots Color', 'great-day-improvements'),
							},
						]}
						initialOpen={true}
					/>
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<div className="history-timeline-section__inner">
					<div className="container">
						{ showHeading  && (
							<div className='history-timeline-section-top'>
								{showHeading && (
									<RichText
										tagName="h2"
										placeholder={__('Enter Heading', 'great-day-improvements')}
										value={heading}
										onChange={(value) =>
											setAttributes({ heading: value })
										}
										className="section-heading"
										style={headingStyle}
									/>
								)}
							</div>
						)}
							<div className='history-timeline-section-bottom__wrapper'>
								<div className='history-timeline-section--slider-wrapper'>
									<Slider asNavFor={nav2} ref={slider => (sliderRef1 = slider)} {...settings} className='history-timeline'>
											{yearCardItems}
									</Slider>
									<Slider  asNavFor={nav1} ref={slider => (sliderRef2 = slider)} {...mapDescSliderSettings} className='history-timeline-labels'>
											{yearCardDesc}
									</Slider>
									{ isSelected && (
										<div className="add-item-wrap small-icon">
											<Tooltip text={ __( 'Add New Year History', 'great-day-improvements' ) }>
												<i
													className="dashicons dashicons-plus-alt2 add-new-item"
													onClick={ () => {
														addNewItem();
													} }
												></i>
											</Tooltip>
										</div>
									)}
								</div>
							</div>
					</div>
				</div>
			</div>
		</Fragment>
	);
}

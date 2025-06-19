/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/anchor-has-content */
/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

import apiFetch from '@wordpress/api-fetch';
import AsyncSelect from 'react-select/async';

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
	ToggleControl,
	TextControl,
	RadioControl,
	Tooltip,
	SelectControl,
	Button,
	ComboboxControl,
} from '@wordpress/components';

/**
 * React hook that is used to mark the packages element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-element/
 */
import { WPElement, useEffect, useState, Fragment } from '@wordpress/element';

/**
 * React hook that is used to mark the server side render element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-server-side-render/
 */
import ServerSideRender from "@wordpress/server-side-render";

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
export default function Edit({
	attributes,
	setAttributes,
	clientId,
	className,
}) {
	const {
		blockID,
		heading,
		subHeading,
		btnText,
		showHeading,
		showsubHeading,
		showBtn,
		headingColor,
		subHeadingColor,
		btnBgColor,
		btnTxtColor,
		cards,
		editMode
	} = attributes;

	// Static options for post types
	const postTypeOptions = [
		{ value: 'projects', label: 'Featured Project' },
		{ value: 'guides', label: 'Guides' },
	];

	const [serviceOption, setServiceOption] = useState([]);
	const [brandOption, setBrandOption] = useState([]);
	const [locationOption, setLocationOption] = useState([]);
	const [postList, setPostList] = useState([]);


	const getFilterOptions = async (itemType, selectedItem, searchTerm, isInitial = false, idx ) => {
		let query = `/wp/v2/${itemType}?per_page=5`;
		if ( searchTerm ) {
			query += `&search=${searchTerm}`;
		}
		query += 'brands' === itemType ? `&_fields=id,title` : `&_fields=id,name`;
		const response = await apiFetch({ path: query });
		let options = [];
		if ( 'brands' === itemType ) {
			options = response.map(post => ({ value: post.id, label: post.title.rendered }));
		} else {
			options = response.map(term => ({ value: term.id, label: term.name }));
		}
		let tempServiceOptions = [...serviceOption];
		let tempBrandOptions = [...brandOption];
		let tempLocationOptions = [...locationOption];
		if ( isInitial ) {
			let tempCard = [...cards];
			tempCard.forEach( ( card, index ) => {
				if ( 'service-type' === itemType && card.service && card.service.value && ! options.find( opt => opt.value == card.service.value ) ) {
					let finalServiceOption = options;
					finalServiceOption.push({ value: card.service.value, label: card.service.label });
					tempServiceOptions.push(finalServiceOption);
				} else {
					tempServiceOptions.push(options);
				}
				if ( 'brands' === itemType && card.brand && card.brand.value && ! options.find( opt => opt.value == card.brand.value ) ) {
					let finalBrandOption = options;
					finalBrandOption.push({ value: card.brand.value, label: card.brand.label });
					tempBrandOptions.push(finalBrandOption);
				} else {
					tempBrandOptions.push(options);
				}
				if ( 'locations' === itemType && card.location && card.location.value && ! options.find( opt => opt.value == card.location.value ) ) {
					let finalLocationOption = options;
					finalLocationOption.push({ value: card.location.value, label: card.location.label });
					tempLocationOptions.push(finalLocationOption);
				} else {
					tempLocationOptions.push(options);
				}
			});
		} else {
			if ( selectedItem && selectedItem.value && ! options.find( opt => opt.value == selectedItem.value ) ) {
				options.push({ value: selectedItem.value, label: selectedItem.label });
			}
			if ( 'service-type' === itemType ) {
				tempServiceOptions[idx] = options;
			} else if ( 'brands' === itemType ) {
				tempBrandOptions[idx] = options;
			} else if ( 'locations' === itemType ) {
				tempLocationOptions[idx] = options;
			}
		}
		
		if ( 'service-type' === itemType ) {
			setServiceOption(tempServiceOptions);
		} else if ( 'brands' === itemType ) {
			setBrandOption(tempBrandOptions);
		} else if ( 'locations' === itemType ) {
			setLocationOption(tempLocationOptions);
		}
	};

	const fetchPostList = async ( searchTerm, idx) => {
		const tempCard = [...cards];
		try {
			let query = `/great-day-improvements/v1/get-post-list?post_type=${tempCard[idx].postType}&search=${searchTerm}&per_page=99`;

			// Add filtering by selected taxonomies for this card.
			if (tempCard[idx].serviceType && tempCard[idx].serviceType.value && null !== tempCard[idx].serviceType.value ) {
				query += `&service=${tempCard[idx].serviceType.value}`;
			}
			if (tempCard[idx].location && tempCard[idx].location.value && null !== tempCard[idx].location.value ) {
				query += `&location=${tempCard[idx].location.value}`;
			}
			if (tempCard[idx].brand && tempCard[idx].brand.value && null !== tempCard[idx].brand.value ) {
				query += `&brand=${tempCard[idx].brand.value}`;
			}

			const response = await apiFetch({ path: query });
			let options = response.map(post => ({
				value: post.id,
				label: post.title,
			}));
			if ( tempCard[idx].post && tempCard[idx].post.value && ! options.find(opt => opt.value == tempCard[idx].post.value ) ) {
				options.push({ value: tempCard[idx].post.value, label: tempCard[idx].post.label });
			}
			let tempPostList = [...postList];
			tempPostList[idx] = options;
			setPostList(tempPostList);
		} catch (error) {
			console.error(`Error while fetching ${tempCard.postType}`);
		}
	}

    useEffect(() => {

		if ( 0 === serviceOption.length ) {
			getFilterOptions( 'service-type', null, '', true );
		}
		if ( 0 === brandOption.length ) {
			getFilterOptions( 'brands', null, '', true );
		}
		if ( 0 === locationOption.length ) {
			getFilterOptions( 'locations', null, '', true );
		}
		let cardsCopy = [...cards];
		cardsCopy.forEach( ( card, index ) => {
			if ( 'manual' === card.type ) {
				let tempPostList = [...postList];
				if ( ! tempPostList[index] ) {
					tempPostList[index] = [];
					setPostList(tempPostList);
				}
			}
			if ( 'dynamic' === card.type ) {
				fetchPostList( '', index );
			}
		});
        // // Load initial options for taxonomies
        // cardState.forEach((card, index) => {
        //     loadInitialTaxonomyOptions('service-type', card.serviceType, (options) => {
        //         const updatedState = [...cardState];
        //         updatedState[index].serviceTypeOptions = options;
        //         setCardState(updatedState); // Update the state with service types for each card
        //     });
        //     loadInitialTaxonomyOptions('locations', card.location, (options) => {
        //         const updatedState = [...cardState];
        //         updatedState[index].locationOptions = options;
        //         setCardState(updatedState); // Update the state with locations for each card
        //     });
		// 	loadInitialBrandOptions(index, card.brand, (options) => {
		// 		const updatedState = [...cardState];
		// 		updatedState[index].brandOptions = options;
		// 		setCardState(updatedState); // Update the state with brands for each card
		// 	});

        //     // Load posts based on selected taxonomies
        //     loadInitialPostOptions(index);
        // });
    }, [cards]); // Re-run whenever the card state changes

    const updateCardField = (index, field, value) => {
        const updatedCards = [...cards];
        updatedCards[index] = { ...updatedCards[index], [field]: value };
        setAttributes({ cards: updatedCards });
    };

    // const fetchTerms = (taxonomy) => async (inputValue, callback) => {
    //     try {
    //         const response = await apiFetch({
    //             path: `/wp/v2/${taxonomy}?search=${inputValue}&per_page=10`,
    //         });
    //         const options = response.map(term => ({ value: term.id, label: term.name }));
    //         callback(options);
    //     } catch (error) {
    //         console.error(`Error fetching ${taxonomy}:`, error);
    //         callback([]);
    //     }
    // };

	// const fetchBrandList = (cardIndex) => async (inputValue, callback) => {
	// 	try {
	// 		const response = await apiFetch({ path: `/wp/v2/brands?search=${inputValue}&per_page=10` });
	// 		const options = response.map(post => ({
	// 			value: post.id,
	// 			label: post.title.rendered,
	// 		}));
	// 		callback(options);
	// 	} catch (error) {
	// 		console.error('Error fetching brands:', error);
	// 		callback([]);
	// 	}
	// };

    // const fetchPostList = (cardIndex) => async (inputValue, callback) => {
    //     const card = cardState[cardIndex];
    //     try {
    //         let query = `/great-day-improvements/v1/get-post-list?post_type=${card.postType}&search=${inputValue}&per_page=10`;

    //         // Add filtering by selected taxonomies for this card
    //         if (card.serviceType) {
    //             query += `&service=${card.serviceType.value}`;
    //         }
    //         if (card.location) {
    //             query += `&location=${card.location.value}`;
    //         }
	// 		if (card.brand) {
    //             query += `&brand=${card.brand.value}`;
    //         }

    //         const response = await apiFetch({ path: query });
    //         const options = response.map(post => ({
    //             value: post.id,
    //             label: post.title,
    //         }));
    //         callback(options);
    //     } catch (error) {
    //         console.error('Error fetching projects:', error);
    //         callback([]);
    //     }
    // };

	setAttributes({ blockID: `block-${clientId}` });

	const classes = clsx(
		className,
		'choose-the-great-day-way-section',
		editMode && 'is-edit-mode'
	);

	const headingStyle = {};
	if (headingColor) {
		headingStyle.color = headingColor;
	}

	const subHeadingStyle = {};
	if (subHeadingColor) {
		subHeadingStyle.color = subHeadingColor;
	}

	const buttonStyle = {
        backgroundColor: btnBgColor ? btnBgColor : '',
		color: btnTxtColor ? btnTxtColor : ''
    };

	const blockProps = useBlockProps({
		className: classes,
	});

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
						<ToggleControl
							label={__('Show Description', 'great-day-improvements')}
							checked={showsubHeading}
							onChange={(value) =>
								setAttributes({ showsubHeading: value })
							}
						/>
						<ToggleControl
							label={__('Show Button', 'great-day-improvements')}
							checked={showBtn}
							onChange={(value) =>
								setAttributes({ showBtn: value })
							}
						/>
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
								value: subHeadingColor,
								onChange: (value) => {
									setAttributes({ subHeadingColor: value });
								},
								label: __('Sub Heading Color', 'great-day-improvements'),
							},
							{
								value: btnBgColor,
								onChange: (value) => {
									setAttributes({ btnBgColor: value });
								},
								label: __('Button Background Color', 'great-day-improvements'),
							},
              				{
								value: btnTxtColor,
								onChange: (value) => {
									setAttributes({ btnTxtColor: value });
								},
								label: __('Button Text Color', 'great-day-improvements'),
							}
						]}
						initialOpen={true}
					/>
					{cards.map((card, index) => (
						<PanelColorSettings
							title={__(`Card ${parseInt(index + 1)} Color`, 'great-day-improvements')}
							colorSettings={[
								{
									value: card.bgColor,
									onChange: (value) => {
										updateCardField(index, 'bgColor', value);
									},
									label: __('Background Color', 'great-day-improvements'),
								},
								{
									value: card.headingColor,
									onChange: (value) => {
										updateCardField(index, 'headingColor', value);
									},
									label: __('Card Heading Color', 'great-day-improvements'),
								},
								{
									value: card.titleColor,
									onChange: (value) => {
										updateCardField(index, 'titleColor', value);
									},
									label: __('Title Color', 'great-day-improvements'),
								},
								{
									value: card.descColor,
									onChange: (value) => {
										updateCardField(index, 'descColor', value);
									},
									label: __('Description Color', 'great-day-improvements'),
								},
								{
									value: card.linkColor,
									onChange: (value) => {
										updateCardField(index, 'linkColor', value);
									},
									label: __('Link Color', 'great-day-improvements'),
								},
								{
									value: card.linkIconColor,
									onChange: (value) => {
										updateCardField(index, 'linkIconColor', value);
									},
									label: __('Link Icon Color', 'great-day-improvements'),
								},
							]}
							initialOpen={true}
						/>
					))}
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<div className="choose-the-great-day-way-section-inner">
					<div className="edit-preview">
						<button
							className="components-button is-primary edit-preview-btn"
							onClick={() => setAttributes({ editMode: !editMode })}
						>
						{ editMode ? 'Preview' : 'Edit'}
						</button>
					</div>
					{ editMode ? (
						<div className="container">
							{(showHeading || showsubHeading || showBtn) && (
								<div className='section-top'>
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
									{showsubHeading && (
										<RichText
											tagName="p"
											placeholder={__('Enter sub heading', 'great-day-improvements')}
											value={subHeading}
											onChange={(value) =>
												setAttributes({ subHeading: value })
											}
											className="sub-heading"
											style={subHeadingStyle}
										/>
									)}
									{showBtn && (
										<div class="wp-block-buttons">
											<div class="wp-block-button">
												<RichText
													tagName="p"
													placeholder={__('Button', 'great-day-improvements')}
													value={btnText}
													onChange={(value) =>
														setAttributes({ btnText: value })
													}
													className="wp-block-button__link"
													style={buttonStyle}
												/>
											</div>
										</div>
									)}
								</div>
							)}
							<>
								<div className='column-section'>
									{ cards.map( (card, index ) => (
										<div className="column">
											<div className="select-card-type">
												<RadioControl
													label="Select Card Type"
													selected={ card.type }
													options={[
														{ label: 'Manual', value: 'manual' },
														{ label: 'Dynamic', value: 'dynamic' },
													]}
													onChange={(value) => updateCardField(index, 'type', value)}
												/>
											</div>
											<>
												{ 'manual' === card.type && (
													<>
														<RichText
															tagName="h2"
															value={ card.heading }
															placeholder={ __( 'Enter Heading', 'great-day-improvements' ) }
															onChange={ ( title ) => {
																const arrayCopy = [ ...cards ];
																arrayCopy[ index ].heading = title;
																setAttributes( {
																	cards: arrayCopy,
																} );
															} }
														/>
														{ ! card.image?.url && (
															<div className="image-select-wrap">
																<MediaUploadCheck>
																	<MediaUpload
																		onSelect={ ( media ) => {
																			const arrayCopy = [
																				...cards,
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
																				cards:
																					arrayCopy,
																			} );
																		} }
																		allowedTypes={ [ 'image' ] }
																		value={ card.image?.id }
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
														{ card.image?.url && (
															<div className="image-preview image-controle-visible-hover">
																<div className="image-controls icon-center-fixed small-icons">
																	<MediaUploadCheck>
																		<MediaUpload
																			onSelect={ ( media ) => {
																				const arrayCopy = [
																					...cards,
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
																					cards:
																						arrayCopy,
																				} );
																			} }
																			allowedTypes={ [ 'image' ] }
																			value={ card.image.id }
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
																						...cards,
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
																						cards:
																							arrayCopy,
																					} );
																				} }
																				icon="remove"
																			></i>
																		</Tooltip>
																	</MediaUploadCheck>
																</div>
																<div class="image-wrap">
																	<img
																		src={ card.image.url }
																		alt={ card.image.alt }
																		width={ card.image.width }
																		height={ card.image.height }
																	/>
																</div>
															</div>
														) }
														{ 1 !== index && (
															<RichText
																tagName="h3"
																value={ card.title }
																placeholder={ __( 'Enter Title', 'great-day-improvements' ) }
																onChange={ ( title ) => {
																	const arrayCopy = [ ...cards ];
																	arrayCopy[ index ].title = title;
																	setAttributes( {
																		cards: arrayCopy,
																	} );
																} }
															/>
														)}
														<RichText
															tagName="p"
															value={ card.description }
															placeholder={ __( 'Enter Description', 'great-day-improvements' ) }
															onChange={ ( title ) => {
																const arrayCopy = [ ...cards ];
																arrayCopy[ index ].description = title;
																setAttributes( {
																	cards: arrayCopy,
																} );
															} }
														/>
														<RichText
															tagName="p"
															value={ card.linkText }
															placeholder={ __( 'Card Link', 'great-day-improvements' ) }
															onChange={ ( title ) => {
																const arrayCopy = [ ...cards ];
																arrayCopy[ index ].linkText = title;
																setAttributes( {
																	cards: arrayCopy,
																} );
															} }
															className="allow-link"
														/>
													</>
												)}
												{ 'dynamic' === card.type && (
													<>
														<TextControl
															label="Card Heading"
															value={card.heading}
															onChange={(value) => updateCardField(index, 'heading', value)}
														/>
														<TextControl
															label="Link Text"
															value={card.linkText}
															onChange={(value) => updateCardField(index, 'linkText', value)}
														/>
														<SelectControl
															label="Content Type"
															value={card.postType}
															options={postTypeOptions}
															onChange={(value) => {
																let arrayCopy = [ ...cards ];
																arrayCopy[ index ].post = { "value" : null, "label": null };
																updateCardField(index, 'postType', value);
															}}
														/>
														<ComboboxControl
															__next40pxDefaultSize
															__nextHasNoMarginBottom
															label="Select a post"
															value={ null !== card.post ? card.post.value : '' }
															onChange={ (s) => {
																const postLabel = null !== s ? postList[index].find( opt => opt.value === s).label : s;
																let arrayCopy = [ ...cards ];
																arrayCopy[ index ].post = { "value" : s, "label": postLabel };
																setAttributes({ cards: arrayCopy });
															} }
															options={ postList[index] ? postList[index] : [] }
															onFilterValueChange={ ( inputValue ) => {
																if ( inputValue.length > 2 ) {
																	fetchPostList( inputValue, index );
																} else if ( null === inputValue || '' === inputValue ) {
																	fetchPostList( '', index );
																}
															}}
														/>
														<p className='item-filter-by'>{`Filter ${postTypeOptions.find( opt => opt.value === card.postType).label} by`}</p>
														<ComboboxControl
															__next40pxDefaultSize
															__nextHasNoMarginBottom
															label="Service"
															value={ null !== card.serviceType ? card.serviceType.value : ''}
															onChange={ (s) => {
																const serviceLabel = null !== s ? serviceOption[index].find( opt => opt.value === s).label : s;
																let arrayCopy = [ ...cards ];
																arrayCopy[ index ].serviceType = { "value" : s, "label": serviceLabel };
																setAttributes({ cards: arrayCopy });
															} }
															options={ serviceOption[index] ? serviceOption[index] : [] }
															onFilterValueChange={ ( inputValue ) => {
																if ( inputValue.length > 2 ) {
																	getFilterOptions('service-type', card.serviceType, inputValue, false, index );
																} else if ( null === inputValue || '' === inputValue ) {
																	getFilterOptions('service-type', card.serviceType, '', false, index );
																}
															}}
														/>
														<ComboboxControl
															__next40pxDefaultSize
															__nextHasNoMarginBottom
															label="Brand"
															value={ null !== card.brand ? card.brand.value : '' }
															onChange={ (s) => {
																const brandLabel = null !== s ? brandOption[index].find( opt => opt.value === s).label : s;
																let arrayCopy = [ ...cards ];
																arrayCopy[ index ].brand = { "value" : s, "label": brandLabel };
																setAttributes({ cards: arrayCopy });
															} }
															options={ brandOption[index] ? brandOption[index] : [] }
															onFilterValueChange={ ( inputValue ) => {
																if ( inputValue.length > 2 ) {
																	getFilterOptions('brands', card.brand, inputValue, false, index );
																} else if ( null === inputValue || '' === inputValue ) {
																	getFilterOptions('brands', card.brand, '', false, index );
																}
															}}
														/>
														<ComboboxControl
															__next40pxDefaultSize
															__nextHasNoMarginBottom
															label="Location"
															value={ null !== card.location ? card.location.value : '' }
															onChange={ (s) => {
																const locationLabel = null !== s ? locationOption[index].find( opt => opt.value === s).label : s;
																let arrayCopy = [ ...cards ];
																arrayCopy[ index ].location = { "value" : s, "label": locationLabel };
																setAttributes({ cards: arrayCopy });
															} }
															options={ locationOption[index] ? locationOption[index] : [] }
															onFilterValueChange={ ( inputValue ) => {
																if ( inputValue.length > 2 ) {
																	getFilterOptions('locations', card.location, inputValue, false, index );
																} else if ( null === inputValue || '' === inputValue ) {
																	getFilterOptions('locations', card.location, '', false, index );
																}
															}}
														/>
													</>
												)}
											</>
										</div>
									))}								
								</div>
							</>						
						</div>
					) : (
						<ServerSideRender
							block="great-day-improvements/choose-the-great-day-way"
							httpMethod="POST"
							attributes={{
								heading,
								subHeading,
								btnText,
								showHeading,
								showsubHeading,
								showBtn,
								headingColor,
								subHeadingColor,
								cards,
							}}
						/>
					)}
				</div>
			</div>
		</Fragment>
	);
}

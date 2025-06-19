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
	PanelColorSettings,
	__experimentalPanelColorGradientSettings as PanelColorGradientSettings,
	useBlockProps
} from '@wordpress/block-editor';

/**
 * React hook that is used to mark the components element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/components/
 */
import {
	Button,
	Tooltip,
	PanelBody,
	ToggleControl,
	RangeControl,
	TextControl,
	ComboboxControl
} from '@wordpress/components';

import { useEffect, Fragment, useState } from '@wordpress/element';
import apiFetch from '@wordpress/api-fetch';

import clsx from 'clsx';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @param  root0
 * @param  root0.attributes
 * @param  root0.attributes.heading
 * @param  root0.setAttributes
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#edit
 * @return {WPElement} Element to render.
 */
export default function Edit( { attributes, setAttributes, clientId, className, isSelected } ) {
	const {
		cards,
		bgColor,
		titleColor,
		descriptionColor,				
		htmlAnchor
	} = attributes;

	const [serviceOption, setServiceOption] = useState([]);
	const [brandOption, setBrandOption] = useState([]);
	const [locationOption, setLocationOption] = useState([]);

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

	useEffect( () => {
		if ( 0 === cards.length ) {
			addNewItem();
		}
		if ( 0 === serviceOption.length ) {
			getFilterOptions( 'service-type', null, '', true );
		}
		if ( 0 === brandOption.length ) {
			getFilterOptions( 'brands', null, '', true );
		}
		if ( 0 === locationOption.length ) {
			getFilterOptions( 'locations', null, '', true );
		}
	}, [] );	

	/**
	 * Add new list item
	 */
	const addNewItem = () => {
		const attr = {
			image: {},
			title: '',
			description: '',
			service: { label: null, value: null },
			brand: { label: null, value: null },
			location: { label: null, value: null },
			limit: 10,
		};
		setAttributes( {
			cards: [ ...cards, attr ],
		} );
	}

	/**
	 * Change item order in array
	 *
	 * @param {number} oldIndex
	 * @param {number} newIndex
	 */
	const moveItem = ( oldIndex, newIndex ) => {
		const arrayCopy = [ ...cards ];
		const tempServiceOptions = [ ...serviceOption ];
		const tempBrandOptions = [ ...brandOption ];
		const tempLocationOptions = [ ...locationOption ];

		arrayCopy[ oldIndex ] = cards[ newIndex ];
		arrayCopy[ newIndex ] = cards[ oldIndex ];

		if ( serviceOption[ newIndex ] && serviceOption[ oldIndex ] ) {
			tempServiceOptions[ oldIndex ] = serviceOption[ newIndex ];
			tempServiceOptions[ newIndex ] = serviceOption[ oldIndex ];
		}

		if ( tempBrandOptions[ newIndex ] && tempBrandOptions[ oldIndex ] ) {
			tempBrandOptions[ oldIndex ] = brandOption[ newIndex ];
			tempBrandOptions[ newIndex ] = brandOption[ oldIndex ];
		}

		if ( tempBrandOptions[ newIndex ] && tempBrandOptions[ oldIndex ] ) {
			tempLocationOptions[ oldIndex ] = locationOption[ newIndex ];
			tempLocationOptions[ newIndex ] = locationOption[ oldIndex ];
		}

		setAttributes({ cards: arrayCopy });
		setServiceOption(tempServiceOptions);
		setBrandOption(tempBrandOptions);
		setLocationOption(tempLocationOptions);
	}

	const classes = clsx( className, 'gallery-grid-wrapper', bgColor && 'has_bg_color' );

	const cards_grid_main_classes = clsx(
		'gallery-grid__inner'
	);

	const blockStyle = {};
	bgColor && ( blockStyle.backgroundColor = bgColor );

	const titleStyle = {};
	if ( titleColor ) {
		titleStyle.color = titleColor;
	}

	const descStyle = {};
	if ( descriptionColor ) {
		descStyle.color = descriptionColor;
	}

	const blockProps = useBlockProps( {
		className: classes,
		style: blockStyle
	} );

	const cardItems = cards?.map( ( data, index ) => {
		return (
			<div
				className="gallery-grid__item show-items-hover-wrap"
				key={`item-${index}`}
			>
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
						{ index + 1 < cards.length && (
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
									let arrayCopy = [...cards];
									arrayCopy.splice(index, 1);
									setAttributes({ cards: arrayCopy });
								}
							} }
						></i>
					</Tooltip>
				</div>
				<div className="gallery-item__wrap">
					<div className="gallery-grid__image">
						{ data.image?.url && (
							<img
								src={ data.image.url }
								alt={ data.image.alt }
								width={ data.image.width }
								height={ data.image.height }
							/>
						) }
					</div>
					<div className="gallery-grid__content-box">
						<div className='gallery-grid__content-box-title'>
							<RichText
								tagName="h3"
								value={ data.title }
								placeholder={ __( 'Title', 'great-day-improvements' ) }
								style={titleStyle}
								onChange={ ( title ) => {
									const arrayCopy = [ ...cards ];
									arrayCopy[ index ].title = title;
									setAttributes( {
										cards: arrayCopy,
									} );
								} }
								className="gallery-grid__content-box__heading"
								
							/>
						</div>
						<RichText
							value={data.description}
							tagName="p"
							placeholder={__('Enter Description', 'great-day-improvements')}
							style={descStyle}
							onChange={ ( description ) => {
								const arrayCopy = [ ...cards ];
								arrayCopy[ index ].description = description;
								setAttributes( {
									cards: arrayCopy,
								} );
							} }
						/>
					</div>
				</div>
			</div>
		);
	} );

	return (
		<Fragment>
			<InspectorControls>
				<div className="great-day-improvements-block-sidebar">
					<PanelBody
						title={ __( 'Cards Settings', 'great-day-improvements' ) }
						initialOpen={ true }
					>
						{ cards?.map( ( data, index ) => (
							<PanelBody
								title={ __( `Card ${index + 1}`, 'great-day-improvements' ) }
								initialOpen={ true }
							>
								<label
									htmlFor="background-image"
									className="inspector-mb-0"
									style={{ fontSize: "13px" }}
								>
									{__("Background Image", "great-day-improvements")}
								</label>
								{ ! data.image?.url && (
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
										<img
											src={ data.image.url }
											alt={ data.image.alt }
											width={ data.image.width }
											height={ data.image.height }
										/>
									</div>
								) }
								<br/>
								<RangeControl
									label="Number of Posts"
									value={data.limit}
									onChange={(newLimit) => {
										let arrayCopy = [ ...cards ];
										arrayCopy[ index ].limit = newLimit;
										setAttributes({ cards: arrayCopy });
									}}
									min={1}
									max={99}
								/>
								<label									
									className="inspector-mb-0"
									style={{ fontSize: "13px" }}
								>
									{__("Select Taxonomies to attach media", "great-day-improvements")}
								</label>
								<ComboboxControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label="Service"
									value={ data.service.value }
									onChange={ (s) => {
										const serviceLabel = null !== s ? serviceOption[index].find( opt => opt.value === s).label : s;
										let arrayCopy = [ ...cards ];
										arrayCopy[ index ].service = { "value" : s, "label": serviceLabel };
										setAttributes({ cards: arrayCopy });
									} }
									options={ serviceOption[index] ? serviceOption[index] : [] }
									onFilterValueChange={ ( inputValue ) => {
										if ( inputValue.length > 2 ) {
											getFilterOptions('service-type', data.service, inputValue, false, index );
										} else if ( null === inputValue || '' === inputValue ) {
											getFilterOptions('service-type', data.service, '', false, index );
										}
									}}
								/>
								<ComboboxControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label="Brand"
									value={ data.brand.value }
									onChange={ (s) => {
										const brandLabel = null !== s ? brandOption[index].find( opt => opt.value === s).label : s;
										let arrayCopy = [ ...cards ];
										arrayCopy[ index ].brand = { "value" : s, "label": brandLabel };
										setAttributes({ cards: arrayCopy });
									} }
									options={ brandOption[index] ? brandOption[index] : [] }
									onFilterValueChange={ ( inputValue ) => {
										if ( inputValue.length > 2 ) {
											getFilterOptions('brands', data.brand, inputValue, false, index );
										} else if ( null === inputValue || '' === inputValue ) {
											getFilterOptions('brands', data.brand, '', false, index );
										}
									}}
								/>
								<ComboboxControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label="Location"
									value={ data.location.value }
									onChange={ (s) => {
										const locationLabel = null !== s ? locationOption[index].find( opt => opt.value === s).label : s;
										let arrayCopy = [ ...cards ];
										arrayCopy[ index ].location = { "value" : s, "label": locationLabel };
										setAttributes({ cards: arrayCopy });
									} }
									options={ locationOption[index] ? locationOption[index] : [] }
									onFilterValueChange={ ( inputValue ) => {
										if ( inputValue.length > 2 ) {
											getFilterOptions('locations', data.location, inputValue, false, index );
										} else if ( null === inputValue || '' === inputValue ) {
											getFilterOptions('locations', data.location, '', false, index );
										}
									}}
								/>
							</PanelBody>
						))}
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
			<InspectorControls group='styles'>
				<div className="great-day-improvements-block-sidebar">
					<PanelColorGradientSettings 
						title={__('Reset Colors', 'great-day-improvements')}
						settings={[
							{
								label: __('Section Background Color', 'great-day-improvements'),
								colorValue: bgColor,
								onColorChange: (value) => {
									setAttributes({ bgColor: value });
								},
								enableAlpha: true
							},
							{
								label: __('Grid Title Color', 'great-day-improvements'),
								colorValue: titleColor,
								onColorChange: (value) => {
									setAttributes({ titleColor: value });
								},
								enableAlpha: true
							},
							{
								label: __('Grid Description Color', 'great-day-improvements'),
								colorValue: descriptionColor,
								onColorChange: (value) => {
									setAttributes({ descriptionColor: value });
								},
								enableAlpha: true
							}
						]}
					></PanelColorGradientSettings>
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<div className="container">						
					<div className={cards_grid_main_classes}>
						{ cardItems }
					</div>
					{ isSelected && (
						<div className="add-item-wrap small-icon">
							<Tooltip text={ __( 'Add New Item', 'great-day-improvements' ) }>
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
		</Fragment>
	);
}

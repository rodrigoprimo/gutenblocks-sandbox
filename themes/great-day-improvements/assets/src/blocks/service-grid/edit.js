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
	TextControl
} from '@wordpress/components';

import { useEffect, Fragment } from '@wordpress/element';

import clsx from 'clsx';

import { leftAlign, rightAlign, centerAlign } from '../icons';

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
		sectionId,
		enableTitleArrow,
		columns,
		heading,
		cards,
		bgColor,
		headingColor,
		titleColor,
		descriptionColor,
		showHeading,
		headingAlign,
		htmlAnchor
	} = attributes;

	useEffect( () => {
		if ( 0 === cards.length ) {
			initList();
		}
		if ( !sectionId ) {
			setAttributes({ sectionId: `block-${clientId}` });
		}
	}, [] );

	/**
	 * Initialize list array
	 */
	const initList = () => {
		setAttributes( {
			cards: [
				{
					image: {},
					title: '',
					description: '',
					arrowIcon: ''
				},
				{
					image: {},
					title: '',
					description: '',
					arrowIcon: ''
				},
			],
		} );
	}

	/**
	 * Add new list item
	 */
	const addNewItem = () => {
		const attr = {
			image: {},
			title: '',
			description: '',
			arrowIcon: ''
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
		arrayCopy[ oldIndex ] = cards[ newIndex ];
		arrayCopy[ newIndex ] = cards[ oldIndex ];

		setAttributes( {
			cards: arrayCopy,
		} );
	}

	const classes = clsx( className, 'service-grid-wrapper', bgColor && 'has_bg_color' );

	const cards_grid_main_classes = clsx(
		'service-grid__inner',
		columns && 'has-' + columns + '-columns'
	);

	const blockStyle = {};
	bgColor && ( blockStyle.backgroundColor = bgColor );

	const headingStyle = {};
	if ( headingColor || headingAlign ) {
		headingStyle.color = headingColor;
		headingStyle.textAlign = headingAlign;
	}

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
				className="service-grid__item show-items-hover-wrap"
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
				<div className="service-grid__image">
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
				</div>
				<div className="service-grid__content-box">
					<div className='service-grid__content-box-title'>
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
							className={`service-grid__content-box__heading ${enableTitleArrow ? 'arrow-icon' : 'service-grid__content-box__heading'}`}
							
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
		);
	} );

	return (
		<Fragment>
			<InspectorControls>
				<div className="great-day-improvements-block-sidebar">
					<PanelBody
						title={ __( 'Settings', 'great-day-improvements' ) }
						initialOpen={ true }
					>
						<ToggleControl
							label={ __( 'Show Heading', 'great-day-improvements' ) }
							checked={ showHeading }
							onChange={ () => setAttributes( { showHeading: ! showHeading } ) }
						/>

						<ToggleControl
							label={ __( 'Show Title Arrow Icon', 'great-day-improvements' ) }
							checked={ enableTitleArrow }
							onChange={ () => setAttributes( { enableTitleArrow: ! enableTitleArrow } ) }
						/>
						<RangeControl
							label={__('Columns', 'great-day-improvements')}
							value={columns}
							onChange={columns => setAttributes({ columns })}
							min={2}
							max={4}
						/>
					</PanelBody>
					<PanelBody title={__('Alignment Settings', 'great-day-improvements')} initialOpen={false}>
						<div className="setting-row inspector-field-alignment inspector-field inspector-responsive">
							<label>{__('Heading Alignment', 'great-day-improvements')}</label>
							<div className="inspector-field-button-list inspector-field-button-list-fluid">
								<button
									className={`inspector-button ${'left' === headingAlign ? 'active' : ''}`}
									onClick={() => {
										setAttributes({ headingAlign: 'left' });
									}}
								>
									{leftAlign}
								</button>
								<button
									className={`inspector-button ${'center' === headingAlign ? 'active' : ''}`}
									onClick={() => {
										setAttributes({ headingAlign: 'center' });
									}}
								>
									{centerAlign}
								</button>
								<button
									className={`inspector-button ${'right' === headingAlign ? 'active' : ''}`}
									onClick={() => {
										setAttributes({ headingAlign: 'right' });
									}}
								>
									{rightAlign}
								</button>
							</div>
						</div>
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
								label: __('Section Heading Color', 'great-day-improvements'),
								colorValue: headingColor,
								onColorChange: (value) => {
									setAttributes({ headingColor: value });
								},
								enableAlpha: true
							},
							{
								label: __('Grid Title  Color', 'great-day-improvements'),
								colorValue: titleColor,
								onColorChange: (value) => {
									setAttributes({ titleColor: value });
								},
								enableAlpha: true
							},
							{
								label: __('Grid Description  Color', 'great-day-improvements'),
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
						{showHeading && (
							<div className='service-grid__detail-wrapper'>
									<RichText
										value={heading}
										tagName="h2"
										placeholder={__('Enter Heading', 'great-day-improvements')}
										onChange={heading => setAttributes({ heading })}
										style={headingStyle}
									/>
							</div>
						)}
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

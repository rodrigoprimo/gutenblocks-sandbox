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
import { InspectorControls, PanelColorSettings, MediaUpload, MediaUploadCheck, RichText, useBlockProps } from '@wordpress/block-editor';

/**
 * React hook that is used to mark the components element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/components/
 */
import { PanelBody, Button, Tooltip, ToggleControl, TextControl, BaseControl } from '@wordpress/components';

import { Fragment, useState, useRef, useEffect } from '@wordpress/element';

import clsx from 'clsx';

import './editor.scss';

import leftAlignLayout from '../../images/block-layouts/media-text-with-list-left.png';
import rightAlignLayout from '../../images/block-layouts/media-text-with-list-right.png';
/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @param root0
 * @param root0.attributes
 * @param root0.attributes.heading
 * @param root0.setAttributes
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#edit
 * @return {WPElement} Element to render.
 */
export default function Edit({ attributes, setAttributes, className }) {
	console.log(attributes);
	const {
		heading,
		description,
		list,
		buttonText,
		showButton,
		images,
		bgColor,
		headingColor,
		descColor,
		listColor,
		buttonBgColor,
		buttonTextColor,
		layout,
		htmlAnchor
	} = attributes;

	const classes = clsx(
		className,
		'media-text-with-list',
		bgColor && 'has_bg_color'
	);

	const innerClasses = clsx(
		'media-text-with-list__inner',
		layout === 'left-cnt' && 'flex-direction-row-reverse',
	);


	const wrapperStyle = {}
	bgColor && ( wrapperStyle.backgroundColor = bgColor );

	// const contentBgStyle = {}
	// backgroundColor && ( contentBgStyle.backgroundColor = backgroundColor );

	const headingColorStyle = {}
	headingColor && ( headingColorStyle.color = headingColor );

	const descColorStyle = {}
	descColor && ( descColorStyle.color = descColor );

	const listColorStyle = {}
	listColor && ( listColorStyle.color = listColor );


	const buttonStyle = {
        backgroundColor: buttonBgColor ? buttonBgColor : '',
		color: buttonTextColor ? buttonTextColor : ''
    };

	const ALLOWED_MEDIA_TYPES = [ 'image' ];

	const blockProps = useBlockProps( {
		className: classes,
		id: htmlAnchor,
		style: wrapperStyle
	} );

	const initList = () => {
        setAttributes({
            list: [
                ...list,
                {
                    listText: '',
                }
            ]
        });
    }

    const addNewListItem = () => {
        let attr = {
            listText: '',
        }
        setAttributes({
            list: [...list, attr]
        });
    }

    const moveItem = (oldIndex, newIndex) => {

        let arrayCopy = [...list]

        arrayCopy[oldIndex] = list[newIndex]
        arrayCopy[newIndex] = list[oldIndex]

        setAttributes({
            list: arrayCopy
        })
    }

	const moveImage = (oldIndex, newIndex) => {

        let arrayCopy = [...images]

        arrayCopy[oldIndex] = images[newIndex]
        arrayCopy[newIndex] = images[oldIndex]

        setAttributes({
            images: arrayCopy
        })
    }

    useEffect(() => {
        if (0 === list.length) {
            initList();
        }
    }, []);

	const layoutOptions = [
        { label: 'Layout 1', value: 'right-cnt', image: rightAlignLayout },
        { label: 'Layout 2', value: 'left-cnt', image: leftAlignLayout },
    ];

	const handleLayoutChange = (selectedLayout) => {
		console.log(selectedLayout);
        setAttributes({layout: selectedLayout});
		
    };

	return (
		<Fragment>
			<InspectorControls>
				<div className="great-day-improvements-block-sidebar">
					<PanelBody title={__('Layout Settings', 'great-day-improvements')} initialOpen={true}>
                        <BaseControl
                            label={__('Select Layout', 'great-day-improvements')}
                            id="layout-selector"
                        >
                            <div className="layout-selector">
                                {layoutOptions.map(option => (
                                    <Button
                                        key={option.value}
                                        className={`layout-option ${layout === option.value ? 'selected' : ''}`}
                                        onClick={() => handleLayoutChange(option.value)}
                                    >
                                        <img
                                            src={option.image}
                                            alt={option.label}
                                        />
                                        <span>{option.label}</span>
                                    </Button>
                                ))}
                            </div>
                        </BaseControl>
                    </PanelBody>
					<PanelBody title={__('Hide/Show Settings', 'great-day-improvements')} initialOpen={false}>
						<ToggleControl
							label={__("Show Button", "great-day-improvements")}
							checked={showButton}
							onChange={(value) =>
								setAttributes({
									showButton: value,
								})
							}
						/>
					</PanelBody>
					<PanelBody
					title={__('Anchor Settings', 'great-day-improvements')}
					initialOpen={false}
				>
					<TextControl
						label={__('HTML anchor', 'great-day-improvements')}
						type="string"
						value={htmlAnchor}
						onChange={(value) =>
							setAttributes({ htmlAnchor: value })
						}
					/>
					<p
						className="components-base-control__help"
						style={{ fontStyle: 'normal' }}
					>
						{__(
							'Enter a word or two — without spaces — to make a unique web address just for this block, called an “anchor”. Then, you’ll be able to link directly to this section of your page. ',
							'great-day-improvements'
						)}
						<a
							href="https://wordpress.org/documentation/article/page-jumps/"
							target="_blank"
							rel="noopener noreferrer"
						>
							{__('Learn more about anchors', 'great-day-improvements')}
						</a>
					</p>
				</PanelBody>
				</div>
			</InspectorControls>
			<InspectorControls group='styles'>
				<div className="great-day-improvements-block-sidebar">
					<PanelColorSettings 
						title={__('Reset Colors', 'great-day-improvements')}
						colorSettings={[
							{
								label: __('Background Color', 'great-day-improvements'),
								value: bgColor,
								onChange: (value) => {
									setAttributes({ bgColor: value });
								}
							},
							{
								label: __('Heading Color', 'great-day-improvements'),
								value: headingColor,
								onChange: (value) => {
									setAttributes({ headingColor: value });
								}
							},
							{
								label: __('Description Color', 'great-day-improvements'),
								value: descColor,
								onChange: (value) => {
									setAttributes({ descColor: value });
								}
							},
							{
								label: __('List Color', 'great-day-improvements'),
								value: listColor,
								onChange: (value) => {
									setAttributes({ listColor: value });
								}
							},
							{
								label: __('Button Background Color', 'great-day-improvements'),
								value: buttonBgColor,
								onChange: (value) => {
									setAttributes({ buttonBgColor: value });
								}
							},
							{
								label: __('Button Text Color', 'great-day-improvements'),
								value: buttonTextColor,
								onChange: (value) => {
									setAttributes({ buttonTextColor: value });
								}
							},
						]}
					/>
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<div className="container">
					<div className={innerClasses}>
						<div className="media-text-with-list__content">
							<RichText
								value={heading}
								tagName="h2"
								placeholder={__("Enter Heading", "great-day-improvements")}
								onChange={(title) => setAttributes({heading : title})}
								className="media-text-with-list__heading"
								style={headingColorStyle}
							/>
							<RichText
								value={description}
								tagName="p"
								placeholder={__("This is just placeholder text. Don’t be alarmed, this is just here to fill up space since This is just placeholder text. Don’t be alarmed, this is just here to fill up space since. This is just placeholder text", "great-day-improvements")}
								onChange={(text) =>
									setAttributes({description : text})
								}
								className="media-text-with-list__description"
								style={descColorStyle}
							/>

							<ul className="media-text-with-list__list-cnt">
								{list.map((data, index) => {
									return (
										<div key={'menu-links_' + index} className="media-text-with-list__list-cnt-item show-items-hover-wrap">
											<div className="item-action-wrap small-icons">
												<div className="move-item">
													{0 < index && (
														<Tooltip text={__('Move Up', 'great-day-improvements')}>
															<span
																className="dashicons dashicons-arrow-up-alt2 move-left"
																aria-hidden="true"
																onClick={() => moveItem(index, index - 1)}
															></span>
														</Tooltip>
													)}
													{index + 1 < list.length && (
														<Tooltip text={__('Move Down', 'great-day-improvements')}>
															<span
																className="dashicons dashicons-arrow-down-alt2 move-right"
																onClick={() => moveItem(index, index + 1)}
															></span>
														</Tooltip>
													)}
												</div>
												{1 < list.length && (
													<Tooltip text={__('Remove Item', 'great-day-improvements')}>
														<i className="remove-item dashicons dashicons-no-alt"
															onClick={() => {
																let toDelete = confirm(__('Are you sure you want to delete this item?', 'great-day-improvements'));
																if (true === toDelete) {
																	let arrayCopy = [...list];
																	arrayCopy.splice(index, 1);
																	setAttributes({ list: arrayCopy })
																}
															}}
														></i>
													</Tooltip>
												)}
											</div>

											<RichText
												tagName="li"
											// className={data?.menuItemLink ? "menu-links__text" : "is-empty menu-links__text"}
												placeholder={__('This is just placeholder text.', 'great-day-improvements')}
												value={data.listText}
												onChange={value => {
													let arrayCopy = [...list];
													arrayCopy[index].listText = value;
													setAttributes({ list: arrayCopy });
												}}
												style={listColorStyle}
											/>
										</div>
									)
								})}
                        	</ul>
						<div className="add-item-wrap small-icon">
                            <Tooltip text={__('Add New list Item', 'great-day-improvements')}>
                                <i
                                    className="add-new-item dashicons dashicons-plus"
                                    aria-hidden="true"
                                    onClick={() => {
                                        addNewListItem();
                                    }}
                                ></i>
                            </Tooltip>
                        </div>

						{ showButton && (
							<div class="wp-block-buttons">
								<div class="wp-block-button">
									<RichText
										value={buttonText}
										tagName="p"
										placeholder={__( "Enter Button Text", "great-day-improvements" )}
										onChange={(text) =>
											setAttributes({buttonText: text})
										}
										className="wp-block-button__link"
										style={buttonStyle}
									/>
								</div>
							</div>
						) }
							
						</div>
						<div className='media-text-with-list__images-container'>
							<div className={`media-text-with-list__images ${images.length === 2 ? 'grid-2-image-layout' : '' || images.length=== 3 ? 'grid-3-image-layout' : '' }`}>
								{images.length > 0 ? (
									images.map((item, index) => {
										return (
											<div key={index} className='media-text-with-list__image-wrapper'>
												{item.imgURL && item.imgURL !== '' && (
													<div className="image-preview image-controle-visible-hover">
														<div className="image-controls icon-center-fixed">
															<MediaUploadCheck>
																<MediaUpload
																	onSelect={(media) => {
																		const newImages = [...images];
																		newImages[index].id = media.id;
																		newImages[index].imgURL = media.url;
																		newImages[index].imgAlt = media.alt || media.title;
																		newImages[index].imgWidth = media.width;
																		newImages[index].imgHeight = media.height;
																		setAttributes({ images: newImages });
																	}}
																	allowedTypes={['image']}
																	value={item.id}
																	render={({ open }) => (
																		<Tooltip text={__("Replace Image", "great-day-improvements")}>
																			<i className="dashicons dashicons-edit edit-image" onClick={open}></i>
																		</Tooltip>
																	)}
																/>
															</MediaUploadCheck>
															{0 < index && (
																<Tooltip text={__('Move Left', 'great-day-improvements')}>
																	<i
																		className="dashicons dashicons-arrow-left-alt2 move-left"
																		onClick={() => moveImage(index, index - 1)}
																	></i>
																</Tooltip>
															)}
															{index + 1 < images.length && (
																<Tooltip text={__('Move Right', 'great-day-improvements')}>
																	<i
																		className="dashicons dashicons-arrow-right-alt2 move-right"
																		onClick={() => moveImage(index, index + 1)}
																	></i>
																</Tooltip>
															)}
															<Tooltip text={__("Remove Image", "great-day-improvements")}>
																<i
																	className="dashicons dashicons-no-alt remove-image"
																	onClick={() => {
																		let toDelete = confirm(__('Are you sure you want to delete this item?', 'great-day-improvements'));
																		if (true === toDelete) {
																			const newImages = images.filter((item, i) => i !== index);
																			setAttributes({ images: newImages });
																		}
																	}}
																></i>
															</Tooltip>
														</div>
														<img className="media-text-with-list__img" width={item.imgWidth} height={item.imgHeight} src={item.imgURL} alt={item.imgAlt} />
													</div>
												)}
											</div>
										);
									})
								) : null}
							</div>
							{images.length < 3 && (
								<div className="media-text-with-list__image-upload">
									<MediaUploadCheck>
										<MediaUpload
											onSelect={(media) => {
												const newImages = [...images, { id: media.id, imgURL: media.url, imgAlt: media.alt || media.title, imgWidth: media.width, imgHeight: media.height }];
												setAttributes({ images: newImages });
											}}
											allowedTypes={['image']}
											render={({ open }) => (
												<Button onClick={open} className="button is-secondary">
													{__('Select Image', 'great-day-improvements')}
												</Button>
											)}
										/>
									</MediaUploadCheck>
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</Fragment>
	);
}
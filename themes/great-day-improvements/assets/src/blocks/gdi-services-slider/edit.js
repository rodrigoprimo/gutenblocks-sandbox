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

/**
 * React hook that is used to mark the packages element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-element/
 */
import { WPElement, useEffect, Fragment } from '@wordpress/element';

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
		editMode,
		heading,
		subHeading,
		listItems,
		showHeading,
		showSubHeading,
		showNumbers,
		bgColor,
		headingColor,
		subHeadingColor,
		titleColor,
		numberColor,
		numberBgColor,
		iconColor
	} = attributes;
	setAttributes({});

	useEffect(() => {
		if (0 === listItems.length) {
			initList();
		}
		if(!editMode){
			// Reinitialize Slick in the backend
			const initSlick = () => {
				console.log("backend-slider");
				if ( typeof jQuery !== 'undefined' && jQuery('.gdi-services-slider .gdi-services-slides').length) {
					jQuery('.gdi-services-slider .gdi-services-slides').not('.slick-initialized').slick({
					// Add any slick options here if needed
						slidesToShow: 3,
						slidesToScroll: 1,
						arrows: true,
						//variableWidth: true,
						infinite: false,
					});
				}
			};
			setTimeout(initSlick, 1000);
		}
	}, [
		editMode,
		heading,
		subHeading,
		listItems,
		showHeading,
		showSubHeading,
		showNumbers,
		bgColor,
		headingColor,
		subHeadingColor,
		titleColor,
		numberColor,
		numberBgColor,
		iconColor
	]);

	const initList = () => {
		setAttributes({
			listItems: [
				...listItems,
				{
					title: '',
					mediaID: '',
					mediaURL: '',
					mediaAlt: '',
					mediaWidth: '',
					mediaHeight: '',
					mediaType: '',
					mediaMime: '',
					mediaPosterID: '',
					mediaPosterURL: '',
				},
			],
		});
	};

	const addNewItem = () => {
		const attr = {
			title: '',
			mediaID: '',
			mediaURL: '',
			mediaAlt: '',
			mediaWidth: '',
			mediaHeight: '',
			mediaType: '',
			mediaMime: '',
			mediaPosterID: '',
			mediaPosterURL: '',
		};
		setAttributes({
			listItems: [...listItems, attr],
			uniqueId: Math.random(),
		});
	};

	const moveItem = (oldIndex, newIndex) => {
		const arrayCopy = [...listItems];
		arrayCopy[oldIndex] = listItems[newIndex];
		arrayCopy[newIndex] = listItems[oldIndex];

		setAttributes({
			listItems: arrayCopy,
		});
	};

	const classes = clsx(
		className,
		'gdi-services-slider',
		bgColor && 'has_bg_color',
		!showNumbers && 'hide-numbers',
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

	const titleStyle = {};
	if (titleColor) {
		titleStyle.color = titleColor;
	}

	const blockStyle = {
		"--slide-number-color": numberColor || "var(--wp--preset--color--white)",
		"--slide-number-bg-color": numberBgColor || "var(--wp--preset--color--primary)",
		"--gdi-services-slider-icons-color": iconColor || "var(--wp--preset--color--black)"
	};
	if (bgColor) {
		blockStyle.backgroundColor = bgColor;
	}

	const blockProps = useBlockProps({
		className: classes,
		style: blockStyle,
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
							label={__('Show Sub Heading', 'great-day-improvements')}
							checked={showSubHeading}
							onChange={(value) =>
								setAttributes({ showSubHeading: value })
							}
						/>
						<ToggleControl
							label={__('Show Numbers', 'great-day-improvements')}
							checked={showNumbers}
							onChange={(value) =>
								setAttributes({ showNumbers: value })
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
								value: bgColor,
								onChange: (value) => {
									setAttributes({ bgColor: value });
								},
								label: __('Background Color', 'great-day-improvements'),
							},
							...(showHeading
								? [
									{
										value: headingColor,
										onChange: (value) => {
											setAttributes({ headingColor: value });
										},
										label: __('Heading Color', 'great-day-improvements'),
									},
								]
								: []),
							...(showSubHeading
								? [
									{
										value: subHeadingColor,
										onChange: (value) => {
											setAttributes({ subHeadingColor: value });
										},
										label: __('Sub Heading Color', 'great-day-improvements'),
									},
								]
								: []),
							...(showNumbers
								? [
									{
										value: numberColor,
										onChange: (color) =>
											setAttributes({ numberColor: color }),
										label: __('Numbers Color', 'great-day-improvements'),
									},
									{
										value: numberBgColor,
										onChange: (color) =>
											setAttributes({ numberBgColor: color }),
										label: __('Numbers Background Color', 'great-day-improvements'),
									},
								]
								: []),
							{
								value: titleColor,
								onChange: (value) => {
									setAttributes({ titleColor: value });
								},
								label: __('Title Color', 'great-day-improvements'),
							},
							{
								value: iconColor,
								onChange: (value) => {
									setAttributes({ iconColor: value });
								},
								label: __('Slider Arrows and Dots Color', 'great-day-improvements'),
							}
						]}
						initialOpen={true}
					/>
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<div className="edit-preview">
					<button
						className="components-button is-primary edit-preview-btn"
						onClick={() => setAttributes({ editMode: !editMode })}
					>
					{ editMode ? 'Preview' : 'Edit'}
					</button>
				</div>
				{ editMode ? (
					<div class="container">
						<div class="gdi-services-slider-inner">
							<div class="title-desc">
								{showHeading && (
									<RichText
										tagName="h2"
										placeholder={__('Enter Heading', 'great-day-improvements')}
										value={heading}
										onChange={(value) =>
											setAttributes({ heading: value })
										}
										style={headingStyle}
									/>
								)}
								{showSubHeading && (
									<RichText
										tagName="p"
										placeholder={__('Enter Sub Heading', 'great-day-improvements')}
										value={subHeading}
										onChange={(value) =>
											setAttributes({ subHeading: value })
										}
										style={subHeadingStyle}
									/>
								)}
							</div>
							<div className="gdi-services-slides">
								{0 < listItems.length && (
									<>
										{listItems.map((data, index) => {
											return (
												<div
													key={index}
													className={
														'gdi-service-slide show-items-hover-wrap'
													}
												>
													<div className="item-action-wrap pos-abs show-items-hover">
														<div className="move-item">
															{0 < index && (
																<Tooltip
																	text={__(
																		'Move left',
																		'great-day-improvements'
																	)}
																>
																	<span
																		className="dashicons dashicons-arrow-left-alt move-left"
																		onClick={() =>
																			moveItem(
																				index,
																				index -
																				1
																			)
																		}
																		role="button"
																		tabIndex={0}
																		aria-label="Move item left"
																	></span>
																</Tooltip>
															)}
															{index + 1 <
																listItems.length && (
																	<Tooltip
																		text={__(
																			'Move right',
																			'great-day-improvements'
																		)}
																	>
																		<span
																			className="dashicons dashicons-arrow-right-alt move-right"
																			role="button"
																			tabIndex="0"
																			onClick={() =>
																				moveItem(
																					index,
																					index +
																					1
																				)
																			}
																			aria-label="Move item right"
																		></span>
																	</Tooltip>
																)}
														</div>
														{1 < listItems.length && (
															<Tooltip
																text={__(
																	'Remove Item',
																	'great-day-improvements'
																)}
															>
																<i
																	className="remove-item dashicons dashicons-no-alt"
																	role="button"
																	tabIndex="0"
																	onClick={() => {
																		const toDelete =
																			// eslint-disable-next-line no-alert
																			confirm(
																				__(
																					'Are you sure you want to delete this item?',
																					'great-day-improvements'
																				)
																			);
																		if (
																			true ===
																			toDelete
																		) {
																			const updatedArray =
																				listItems.filter(
																					(
																						item,
																						itemIndex
																					) =>
																						itemIndex !==
																						index
																				);

																			setAttributes(
																				{
																					listItems:
																						updatedArray,
																				}
																			);
																		}
																	}}
																	onKeyDown={(
																		e
																	) => {
																		if (
																			e.key ===
																			'Enter' ||
																			e.key ===
																			' '
																		) {
																			e.preventDefault();
																			const toDelete =
																				// eslint-disable-next-line no-alert
																				confirm(
																					__(
																						'Are you sure you want to delete this item?',
																						'great-day-improvements'
																					)
																				);
																			if (
																				true ===
																				toDelete
																			) {
																				const updatedArray =
																					listItems.filter(
																						(
																							item,
																							itemIndex
																						) =>
																							itemIndex !==
																							index
																					);

																				setAttributes(
																					{
																						listItems:
																							updatedArray,
																					}
																				);
																			}
																		}
																	}}
																></i>
															</Tooltip>
														)}
													</div>
													<div className="img-wrap">
														{data.mediaURL ? (
															<Fragment>
																<div className="great-day-improvements-block-control image-preview image-controle-visible-hover">
																	<div className="image-controls icon-center-fixed small-icons">
																		<MediaUploadCheck>
																			<MediaUpload
																				onSelect={(
																					item
																				) => {
																					const arrayCopy =
																						[
																							...listItems,
																						];
																					arrayCopy[
																						index
																					].mediaID =
																						item.id;
																					arrayCopy[
																						index
																					].mediaURL =
																						item.url;
																					arrayCopy[
																						index
																					].mediaAlt =
																						item.alt;
																					arrayCopy[
																						index
																					].mediaWidth =
																						item.width;
																					arrayCopy[
																						index
																					].mediaHeight =
																						item.height;
																					arrayCopy[
																						index
																					].mediaType =
																						item.type;
																					arrayCopy[
																						index
																					].mediaMime =
																						item.mime;
																					setAttributes(
																						{
																							listItems:
																								arrayCopy,
																						}
																					);
																				}}
																				allowedTypes={[
																					'image',
																				]}
																				value={
																					data.mediaID
																				}
																				render={({
																					open,
																				}) => {
																					return (
																						<Tooltip
																							text={__(
																								'Edit Media',
																								'great-day-improvements'
																							)}
																						>
																							<i
																								className="dashicons dashicons-edit edit-image"
																								role="button"
																								tabIndex="0"
																								onClick={
																									open
																								}
																								onKeyDown={(
																									e
																								) => {
																									if (
																										e.key ===
																										'Enter' ||
																										e.key ===
																										' '
																									) {
																										e.preventDefault();
																										open();
																									}
																								}}
																							></i>
																						</Tooltip>
																					);
																				}}
																			/>
																		</MediaUploadCheck>
																		<Tooltip text={__('Remove Media', 'great-day-improvements')} >
																			<i
																				className="dashicons dashicons-no-alt remove-image"
																				role="button"
																				tabIndex="0"
																				onClick={() => {
																					const arrayCopy =
																						[
																							...listItems,
																						];
																					arrayCopy[
																						index
																					].mediaID =
																						'';
																					arrayCopy[
																						index
																					].mediaURL =
																						'';
																					arrayCopy[
																						index
																					].mediaAlt =
																						'';
																					arrayCopy[
																						index
																					].mediaWidth =
																						'';
																					arrayCopy[
																						index
																					].mediaHeight =
																						'';
																					arrayCopy[
																						index
																					].mediaType =
																						'';
																					arrayCopy[
																						index
																					].mediaMime =
																						'';
																					setAttributes(
																						{
																							listItems:
																								arrayCopy,
																						}
																					);
																				}}
																				onKeyDown={(
																					e
																				) => {
																					if (
																						e.key ===
																						'Enter' ||
																						e.key ===
																						' '
																					) {
																						e.preventDefault();
																						const arrayCopy =
																							[
																								...listItems,
																							];
																						arrayCopy[
																							index
																						].mediaID =
																							'';
																						arrayCopy[
																							index
																						].mediaURL =
																							'';
																						arrayCopy[
																							index
																						].mediaAlt =
																							'';
																						arrayCopy[
																							index
																						].mediaWidth =
																							'';
																						arrayCopy[
																							index
																						].mediaHeight =
																							'';
																						arrayCopy[
																							index
																						].mediaType =
																							'';
																						arrayCopy[
																							index
																						].mediaMime =
																							'';
																						setAttributes(
																							{
																								listItems:
																									arrayCopy,
																							}
																						);
																					}
																				}}
																			></i>
																		</Tooltip>
																	</div>
																	<img loading="lazy" width={data.mediaWidth} height={data.mediaHeight} src={data.mediaURL} alt={data.mediaAlt} />
																</div>
															</Fragment>
														) : (
															<MediaUpload
																onSelect={(
																	item
																) => {
																	const arrayCopy =
																		[
																			...listItems,
																		];
																	arrayCopy[
																		index
																	].mediaID =
																		item.id;
																	arrayCopy[
																		index
																	].mediaURL =
																		item.url;
																	arrayCopy[
																		index
																	].mediaAlt =
																		item.alt;
																	arrayCopy[
																		index
																	].mediaWidth =
																		item.width;
																	arrayCopy[
																		index
																	].mediaHeight =
																		item.height;
																	arrayCopy[
																		index
																	].mediaType =
																		item.type;
																	arrayCopy[
																		index
																	].mediaMime =
																		item.mime;
																	setAttributes({
																		listItems:
																			arrayCopy,
																	});
																}}
																type="image"
																value={
																	data.mediaURL
																}
																render={({
																	open,
																}) => (
																	<div className="upload-wrap">
																		<Button
																			onClick={
																				open
																			}
																			className="button"
																		>
																			{__(
																				'Select Media',
																				'great-day-improvements'
																			)}
																		</Button>
																	</div>
																)}
															/>
														)}
													</div>
													<RichText
														tagName="h3"
														placeholder={__(
															'Enter Title',
															'great-day-improvements'
														)}
														value={data.title}
														onChange={(value) => {
															const arrayCopy = [
																...listItems,
															];
															arrayCopy[
																index
															].title = value;
															setAttributes({
																listItems:
																	arrayCopy,
															});
														}}
														style={titleStyle}
														data-number={index + 1}
													/>
												</div>
											);
										})}
									</>
								)}
								<div
									className="add-item-wrap"
									role="button"
									tabIndex="0"
									onClick={() => {
										addNewItem();
									}}
									onKeyDown={(e) => {
										if (e.key === 'Enter' || e.key === ' ') {
											e.preventDefault();
											addNewItem();
										}
									}}
								>
									<Tooltip text={__('Add New Item', 'great-day-improvements')}>
										<i className="add-new-item dashicons dashicons-plus"></i>
									</Tooltip>
								</div>
							</div>
						</div>
					</div>
				) : (
					<ServerSideRender
						block="great-day-improvements/gdi-services-slider"
						httpMethod="POST"
						attributes={{
							heading,
							subHeading,
							listItems,
							showHeading,
							showSubHeading,
							showNumbers,
							bgColor,
							headingColor,
							subHeadingColor,
							titleColor,
							numberColor,
							numberBgColor,
							iconColor,
						}}
					/>
				)}
			</div>
		</Fragment>
	);
}

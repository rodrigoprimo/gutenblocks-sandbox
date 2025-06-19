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
		//blockID,
		sectionTitle,
		listItems,
		showTitle,
		imageID,
		imageURL,
		imageAlt,
		imageWidth,
		imageHeight,
		bgColor,
		headingColor,
		titleColor,
		descColor,
		htmlAnchor
	} = attributes;
	setAttributes({ 
		//blockID: `block-${clientId}` 
	});

	useEffect(() => {
		if (0 === listItems.length) {
			initList();
		}

	}, []);

	const initList = () => {
		setAttributes({
			listItems: [
				...listItems,
				{
					title: '',
					description: '',
				},
			],
		});
	};

	const addNewItem = (event) => {
		const attr = {
			title: '',
			description: '',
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
		'why-choose-us-section',
		bgColor && 'has_bg_color'
	);

	const blockStyle = {
		"--why-chose-bg-color": bgColor || "var(--wp--preset--color--lightgray)"
	};

	const headingStyle = {};
	if (headingColor) {
		headingStyle.color = headingColor;
	}

	const titleStyle = {};
	if (titleColor) {
		titleStyle.color = titleColor;
	}

	const descStyle = {};
	if (descColor) {
		descStyle.color = descColor;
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
							checked={showTitle}
							onChange={(value) =>
								setAttributes({ showTitle: value })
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
								value: bgColor,
								onChange: (value) => {
									setAttributes({ bgColor: value });
								},
								label: __('Background Color', 'great-day-improvements'),
							},
							{
								value: headingColor,
								onChange: (value) => {
									setAttributes({ headingColor: value });
								},
								label: __('Heading Color', 'great-day-improvements'),
							},
							{
								value: titleColor,
								onChange: (value) => {
									setAttributes({ titleColor: value });
								},
								label: __('Title Color', 'great-day-improvements'),
							},
							{
								value: descColor,
								onChange: (color) =>
									setAttributes({ descColor: color }),
								label: __('Description Color', 'great-day-improvements'),
							},
						]}
						initialOpen={true}
					/>
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<div className="why-choose-us-inner">
					<div className="container">
						<div class="left-part">
							{showTitle && (
								<RichText
									tagName="h2"
									placeholder={__('Enter Heading', 'great-day-improvements')}
									value={sectionTitle}
									onChange={(value) =>
										setAttributes({ sectionTitle: value })
									}
									className="section-heading"
									style={headingStyle}
								/>
							)}
							<div className="items">
								{0 < listItems.length && (
									<>
										{listItems.map((data, index) => {
											const accFirstActive =
												index === 0 ? ' active' : '';
											return (
												<div
													key={index}
													className={'item show-items-hover-wrap' + accFirstActive}
												>
													<div className="item-action-wrap show-items-hover">
														<div className="move-item">
															{0 < index && (
																<Tooltip
																	text={__(
																		'Move up',
																		'great-day-improvements'
																	)}
																>
																	<span
																		className="dashicons dashicons-arrow-up-alt move-left"
																		onClick={() =>
																			moveItem(
																				index,
																				index -
																				1
																			)
																		}
																		role="button"
																		tabIndex={0}
																		aria-label="Move item up"
																	></span>
																</Tooltip>
															)}
															{index + 1 <
																listItems.length && (
																	<Tooltip
																		text={__(
																			'Move bottom',
																			'great-day-improvements'
																		)}
																	>
																		<span
																			className="dashicons dashicons-arrow-down-alt move-right"
																			role="button"
																			tabIndex="0"
																			onClick={() =>
																				moveItem(
																					index,
																					index +
																					1
																				)
																			}
																			aria-label="Move item down"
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
													<RichText
														tagName="h3"
														className='item-title'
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
													/>
													<RichText
														tagName="p"
														className='item-desc'
														placeholder={__(
															'Enter Description',
															'great-day-improvements'
														)}
														value={data.description}
														onChange={(value) => {
															const arrayCopy = [
																...listItems,
															];
															arrayCopy[
																index
															].description = value;
															setAttributes({
																listItems:
																	arrayCopy,
															});
														}}
														style={descStyle}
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
									onClick={(event) => {
										addNewItem(event);
									}}
									onKeyDown={(e) => {
										if (e.key === 'Enter' || e.key === ' ') {
											e.preventDefault();
											addNewItem(e);
										}
									}}
								>
									<Tooltip text={__('Add New Item', 'great-day-improvements')}>
										<i className="add-new-item dashicons dashicons-plus"></i>
									</Tooltip>
								</div>
							</div>
						</div>
						<div class="right-part"></div>
					</div>
					<div class="img-wrap great-day-improvements-block-control image-preview image-controle-visible-hover">
						{imageURL ? (
							<>
								<div className="image-controls icon-center-fixed">
									<MediaUploadCheck>
										<MediaUpload
											onSelect={(item) => {
												setAttributes({
													imageID: item.id,
													imageURL: item.url,
													imageAlt: item.alt,
													imageWidth: item.width,
													imageHeight:
														item.height,
												});
											}}
											allowedTypes={['image']}
											value={imageID}
											render={({ open }) => {
												return (
													<Tooltip
														text={__(
															'Edit Image',
															'great-day-improvements'
														)}
													>
														<i
															className="dashicons dashicons-edit edit-image"
															onClick={open}
															role="button"
															tabIndex="0"
															aria-label="Edit image"
															onKeyDown={(
																event
															) => {
																if (
																	event.key ===
																	'Enter' ||
																	event.key ===
																	' '
																) {
																	event.preventDefault();
																	event.currentTarget.click();
																}
															}}
														></i>
													</Tooltip>
												);
											}}
										/>
									</MediaUploadCheck>
									<Tooltip
										text={__(
											'Remove Image',
											'great-day-improvements'
										)}
									>
										<i
											className="dashicons dashicons-no-alt remove-image"
											onClick={() => {
												setAttributes({
													imageID: '',
													imageURL: '',
													imageAlt: '',
													imageWidth: '',
													imageHeight: '',
												});
											}}
											role="button"
											tabIndex="0"
											aria-label="Remove image"
											onKeyDown={(event) => {
												if (
													event.key === 'Enter' ||
													event.key === ' '
												) {
													event.preventDefault();
													event.currentTarget.click();
												}
											}}
										></i>
									</Tooltip>
								</div>
								<img
									loading="lazy" width={imageWidth}
									height={imageHeight}
									src={imageURL}
									alt={imageAlt ? imageAlt : 'Thumbnail'}
								/>
							</>
						) : (
							<MediaUploadCheck>
								<MediaUpload
									onSelect={(item) => {
										setAttributes({
											imageID: item.id,
											imageURL: item.url,
											imageAlt: item.alt,
											imageWidth: item.width,
											imageHeight: item.height,
										});
									}}
									allowedTypes={['image']}
									value={imageURL}
									render={({ open }) => (
										<Button
											onClick={open}
											className="button"
										>
											{__(
												'Upload Image',
												'great-day-improvements'
											)}
										</Button>
									)}
								/>
							</MediaUploadCheck>
						)}
					</div>
				</div>
			</div>
		</Fragment>
	);
}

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
		blockID,
		listItems,
		sectionTitle,
		showHeading,
		backgroundColor,
		headingColor,
		titleColor,
		iconColor,
		descColor,
		previewAccordionBlockImg
	} = attributes;
	setAttributes({ blockID: `block-${clientId}` });

	// Use a placeholder preview if the block is not selected
	if (previewAccordionBlockImg) {
		return (
			<div className="previewAccordionBlockImg"></div>
		);
	}

	const blockStyle = {};
	const pathStyle = {};
	if (backgroundColor) {
		blockStyle.backgroundColor = backgroundColor;
		pathStyle.fill = backgroundColor;
	}else{
		pathStyle.fill = '#ffffff';
	}

	const headingStyle = {};
	if (headingColor) {
		headingStyle.color = headingColor;
	}

	const titleStyle = {};
	if (titleColor) {
		titleStyle.color = titleColor;
	}

	const iconStyle = {};
	if (iconColor) {
		iconStyle.fill = iconColor;
	}

	const descStyle = {};
	if (descColor) {
		descStyle.color = descColor;
	}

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
					list: [],
				},
			],
		});
	};

	const addNewItem = (event) => {
		const attr = {
			title: '',
			description: '',
			list: [],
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

	const addListItem = (index) => {
		const updatedList = [...listItems];

		if (!Array.isArray(updatedList[index].list)) {
			updatedList[index].list = []; // Initialize as an empty array if undefined
		}

		updatedList[index].list.push('');
		setAttributes({ 
			listItems: updatedList,
			uniqueId: Math.random(),
		});
	};

	const removeListItem = (blockIndex, listIndex) => {
		const updatedListItems = [...listItems];
		if (Array.isArray(updatedListItems[blockIndex]?.list)) {
			updatedListItems[blockIndex].list.splice(listIndex, 1);
			setAttributes({ listItems: updatedListItems });
		}
	};

	const updateListItem = (blockIndex, listIndex, value) => {
		const updatedListItems = [...listItems];
		updatedListItems[blockIndex].list[listIndex] = value;
		setAttributes({ listItems: updatedListItems });
	};

	const classes = clsx(
		className, 
		'accordion-section',
		backgroundColor && 'has_bg_color'
	);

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
							label={__('Show Section Heading', 'great-day-improvements')}
							checked={showHeading}
							onChange={(value) =>
								setAttributes({ showHeading: value })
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
								value: backgroundColor,
								onChange: (value) => {
									setAttributes({ backgroundColor: value });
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
								value: iconColor,
								onChange: (value) => {
									setAttributes({ iconColor: value });
								},
								label: __('Icon Color', 'great-day-improvements'),
							},
							{
								value: descColor,
								onChange: (value) => {
									setAttributes({ descColor: value });
								},
								label: __('Description Color', 'great-day-improvements'),
							},
						]}
						initialOpen={true}
					/>
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<div className="container">
					<div className="accordion-section-inner">
						{showHeading && (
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
						<div className="accordions">
							{0 < listItems.length && (
								<>
									{listItems && listItems.map((data, index) => {
										return (
											<div key={index} className={'accordion show-items-hover-wrap'} >
												<div className="item-action-wrap show-items-hover">
													<div className="move-item">
														{0 < index && (
															<Tooltip
																text={__(
																	'Move Up',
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
																		'Move Down',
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
												<div
													className="accordion-title"
													onClick={(event) => {
														const clickedAccordion = event.target.closest('.accordion');
														clickedAccordion.classList.add('accordionactive');

														const siblings = Array.from(clickedAccordion.parentNode.children).filter(function (sibling) {
															return sibling !== clickedAccordion;
														});
														siblings.forEach(function (sibling) {
															sibling.classList.remove('accordionactive');
														});
													}}
												>
													<RichText
														tagName="h3"
														placeholder={__(
															'Enter Title',
															'great-day-improvements'
														)}
														value={data.title || ''}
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
													<svg width="43" height="43" viewBox="0 0 43 43" style={iconStyle} xmlns="http://www.w3.org/2000/svg">
														<circle cx="21.5" cy="21.5" r="21.5" fill="inherit"/>
														<path d="M21.2303 27.7401C21.3647 27.8745 21.5469 27.95 21.7369 27.95C21.927 27.95 22.1092 27.8745 22.2436 27.7401L26.2978 23.6859C26.3663 23.6198 26.4209 23.5407 26.4584 23.4533C26.496 23.3659 26.5157 23.2718 26.5166 23.1767C26.5174 23.0815 26.4993 22.9871 26.4632 22.8991C26.4272 22.811 26.374 22.731 26.3067 22.6637C26.2394 22.5964 26.1594 22.5432 26.0713 22.5071C25.9832 22.4711 25.8889 22.453 25.7937 22.4538C25.6985 22.4546 25.6045 22.4744 25.5171 22.512C25.4296 22.5495 25.3506 22.6041 25.2844 22.6726L22.4536 25.5034L22.4536 16.0126C22.4536 15.8225 22.3781 15.6402 22.2437 15.5058C22.1093 15.3714 21.927 15.2959 21.7369 15.2959C21.5469 15.2959 21.3646 15.3714 21.2302 15.5058C21.0958 15.6402 21.0203 15.8225 21.0203 16.0126L21.0203 25.5034L18.1894 22.6726C18.0543 22.542 17.8732 22.4698 17.6853 22.4714C17.4974 22.4731 17.3177 22.5484 17.1848 22.6813C17.0519 22.8142 16.9766 22.9939 16.9749 23.1818C16.9733 23.3697 17.0455 23.5508 17.1761 23.6859L21.2303 27.7401Z" style={pathStyle}/>
													</svg>
												</div>
												<div className="accordion-content">
													<div 
														className='accordion-content-wrap'
														style={descStyle}
													>
														<RichText 
															tagName="p" 
															placeholder={__( 'Enter Description', 'great-day-improvements' )}
															value={data.description || ''}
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
														/>
														<ul>
															{data.list && data.list.map((item = '', listIndex) => (
																<li key={listIndex} className='show-items-hover-wrap'>
																	<RichText
																		tagName="span"
																		placeholder={__('Enter list item', 'great-day-improvements')}
																		value={item || ''}
																		onChange={(value) =>
																			updateListItem(index, listIndex, value)
																		}
																	/>
																	<span className='item-action-wrap show-items-hover small-icons'>
																		<i className="remove-item dashicons dashicons-no-alt" role="button" tabindex="0" onClick={() => removeListItem(index, listIndex)}></i>
																	</span>
																</li>
															))}
														</ul>
														<div class="add-item-wrap" role="button" tabindex="0" onClick={() => addListItem(index)}>
															<i class="add-new-item dashicons dashicons-plus" tabindex="0"></i>
														</div>
													</div>
												</div>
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
				</div>
			</div>
		</Fragment>
	);
}

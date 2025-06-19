/**
 * Wordpress Dependencies
 */
import { __ } from '@wordpress/i18n';

import { Fragment } from '@wordpress/element';

import {
	RichText,
	InspectorControls,
	useBlockProps,
	MediaUpload,
	MediaUploadCheck,
	InnerBlocks,
	PanelColorSettings
} from '@wordpress/block-editor';
import {
	PanelBody,
	ToggleControl,
	Tooltip,
	Button,
	BaseControl,
} from '@wordpress/components';

import clsx from 'clsx';
import './editor.scss';

import twoColAlignLayout from '../../images/block-layouts/contact-two-col-layout.png';
import oneColAlignLayout from '../../images/block-layouts/contact-one-col-layout.png';

/**
 * Set up component to be exported to main block file
 * @param {Object}   root0               - The root object.
 * @param {Object}   root0.attributes    - The attributes of the root object.
 * @param {Function} root0.setAttributes - Function to set the attributes.
 * @param {string}   root0.className     - The class name.
 */
export default function Edit({ attributes, setAttributes, className }) {
	const { contactContent, 
		layout,
		showFormHeading,
		showFormSubHeading,
		formHeading,
		formSubHeading,
		descriptionColor,
		formHeadingColor,
		formDescriptionColor,
		contactDetailsTextColor
	 } = attributes;

	// const addNewItem = () => {
	// 	const attr = {
	// 		imageID: '',
	// 		imageURL: '',
	// 		imageAlt: '',
	// 		imageWidth: '',
	// 		imageHeight: '',
	// 		description: '',
	// 		contact: '',
	// 		location: '',
	// 		showDescription: true,
	// 		showImage: true,
	// 		showLocation: true,
	// 		showContact: true,
	// 	};
	// 	setAttributes({
	// 		contactContent: [...contactContent, attr],
	// 	});
	// };

	const contactBlockClass = clsx(className, 'contact-us-block');

	const descriptionStyle = {};
	if (descriptionColor) {
		descriptionStyle.color = descriptionColor;
	}

	const contactDetailStyle = {};
	if (contactDetailsTextColor) {
		contactDetailStyle.color = contactDetailsTextColor;
		
	}

	const formHeadingStyle = {};
	if (formHeadingColor) {
		formHeadingStyle.color = formHeadingColor;
	}

	const formDesctyle = {};
	if (formDescriptionColor) {
		formDesctyle.color = formDescriptionColor;
	}


	const blockProps = useBlockProps({
		className: contactBlockClass,
	});

	const layoutOptions = [
		{ label: 'Layout 1', value: '2-column', image: twoColAlignLayout },
        { label: 'Layout 2', value: '1-column', image: oneColAlignLayout },
       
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
					<PanelBody
						title={__('Show/Hide Settings', 'great-day-improvements')}
						initialOpen={true}
					>
						{contactContent.map((contact, index) => (
							<>
								
								<ToggleControl
									key={index}
									label={__('Show Image', 'great-day-improvements')}
									checked={contact.showImage}
									onChange={(value) => {
										const newArray = [...contactContent];
										newArray[index].showImage = value;
										setAttributes({
											contactContent: newArray,
										});
									}}
								/>
								<ToggleControl
									key={index}
									label={__('Show Description', 'great-day-improvements')}
									checked={contact.showDescription}
									onChange={(value) => {
										const newArray = [...contactContent];
										newArray[index].showDescription = value;
										setAttributes({
											contactContent: newArray,
										});
									}}
								/>
								<ToggleControl
									key={index}
									label={__('Show Contact Number', 'great-day-improvements')}
									checked={contact.showContact}
									onChange={(value) => {
										const newArray = [...contactContent];
										newArray[index].showContact = value;
										setAttributes({
											contactContent: newArray,
										});
									}}
								/>
								<ToggleControl
									key={index}
									label={__(
										'Show Location',
										'great-day-improvements'
									)}
									checked={contact.showLocation}
									onChange={(value) => {
										const newArray = [...contactContent];
										newArray[index].showLocation = value;
										setAttributes({
											contactContent: newArray,
										});
									}}
								/>

								<ToggleControl
									key={index}
									label={__(
										'Show Form Heading',
										'great-day-improvements'
									)}
									checked={showFormHeading}
									onChange={(value) => {
										setAttributes({
											showFormHeading: value,
										});
									}}
								/>

								<ToggleControl
									key={index}
									label={__(
										'Show Form Description',
										'great-day-improvements'
									)}
									checked={showFormSubHeading}
									onChange={(value) => {
										setAttributes({
											showFormSubHeading: value,
										});
									}}
								/>
								
							</>
						))}
					</PanelBody>
				</div>
			</InspectorControls>
			<InspectorControls group="styles">
				<div className="great-day-improvements-block-sidebar">
					<PanelColorSettings
						title={__('Color Settings', 'great-day-improvements')}
						colorSettings={[
							{
								value: descriptionColor,
								onChange: (value) => {
									setAttributes({ descriptionColor: value });
								},
								label: __('Description Color', 'great-day-improvements'),
							},
							{
								value: contactDetailsTextColor,
								onChange: (value) => {
									setAttributes({ contactDetailsTextColor: value });
								},
								label: __('Contact Details Text Color', 'great-day-improvements'),
							},
							{
								value: formHeadingColor,
								onChange: (value) => {
									setAttributes({ formHeadingColor: value });
								},
								label: __('Form Heading Color', 'great-day-improvements'),
							},
							{
								value: formDescriptionColor,
								onChange: (value) => {
									setAttributes({ formDescriptionColor: value });
								},
								label: __('Form Description Color', 'great-day-improvements'),
							},
						]}
						initialOpen={true}
					/>
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<div
					className={`contact-page-columns__wrapper ${'2-column' === layout
						? 'two-column'
						: 'single-column'
						}`}
				>
					<div className="contact-page-info">
						{contactContent.map((contact, index) => {
							if (index > 1) {
								return null;
							}
							const SalesItemclasses = clsx(
								'contact-page-text show-items-hover-wrap'
							);
							return (
								<div
									className={SalesItemclasses}
									// eslint-disable-next-line react/no-unknown-property
									contact-item={index}
									key={index}
								>
									<div className='contact-featured-main-wrap'>
										{contact.showDescription && (
											<RichText
												tagName="p"
												className="contact-desc"
												placeholder={__(
													'Short Description',
													'great-day-improvements'
												)}
												value={contact.description}
												onChange={(value) => {
													const newArray = [
														...contactContent,
													];

													newArray[index] = {
														...newArray[index],
														description: value,
													};

													setAttributes({
														contactContent: newArray,
													});
												}}
												style={descriptionStyle}
											/>
										)}
										{contact.showContact && (
											<RichText
												tagName="p"
												className="contact-number"
												placeholder={__(
													'Phone Number',
													'great-day-improvements'
												)}
												value={contact.contact}
												onChange={(value) => {
													const newArray = [
														...contactContent,
													];

													newArray[index] = {
														...newArray[index],
														contact: value,
													};

													setAttributes({
														contactContent: newArray,
													});
												}}
												style={contactDetailStyle}
											/>
										)}
										{contact.showLocation && (
											<RichText
												tagName="p"
												className="contact-location"
												placeholder={__(
													'Location',
													'great-day-improvements'
												)}
												value={contact.location}
												onChange={(value) => {
													const newArray = [
														...contactContent,
													];

													newArray[index] = {
														...newArray[index],
														location: value,
													};

													setAttributes({
														contactContent: newArray,
													});
												}}
												style={contactDetailStyle}
											/>
										)}
									</div>
										{contact.showImage && (
											<div className="contact-featured-image">
												{contact.imageURL && (
													<div className="great-day-improvements-block-control image-preview image-controle-visible-hover">
														<div className="image-controls icon-center-fixed">
															<MediaUploadCheck>
																<MediaUpload
																	onSelect={(
																		item
																	) => {
																		const arrayCopy =
																			[
																				...contactContent,
																			];
																		arrayCopy[
																			index
																		].imageID =
																			item.id;
																		arrayCopy[
																			index
																		].imageURL =
																			item.url;
																		arrayCopy[
																			index
																		].imageAlt =
																			item.alt;
																		arrayCopy[
																			index
																		].imageWidth =
																			item.width;
																		arrayCopy[
																			index
																		].imageHeight =
																			item.height;
																		setAttributes(
																			{
																				contactContent:
																					arrayCopy,
																			}
																		);
																	}}
																	allowedTypes={[
																		'image',
																	]}
																	value={
																		contact.imageID
																	}
																	render={({
																		open,
																	}) => {
																		return (
																			<Tooltip
																				text={__(
																					'Edit Image',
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
																							open();
																						}
																					}}
																					aria-label="Edit image"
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
																	role="button"
																	tabIndex="0"
																	onClick={() => {
																		const toDelete =
																			// eslint-disable-next-line no-alert
																			confirm(
																				__(
																					'Are you sure you want to remove this image?',
																					'great-day-improvements'
																				)
																			);
																		if (
																			toDelete
																		) {
																			const arrayCopy =
																				[
																					...contactContent,
																				];
																			arrayCopy[
																				index
																			] = {
																				...arrayCopy[
																				index
																				],
																				imageID:
																					'',
																				imageURL:
																					'',
																				imageAlt:
																					'',
																				imageWidth:
																					'',
																				imageHeight:
																					'',
																			};
																			setAttributes(
																				{
																					contactContent:
																						arrayCopy,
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
																			e.preventDefault(); // Prevent default action for space key
																			const toDelete =
																				// eslint-disable-next-line no-alert
																				confirm(
																					__(
																						'Are you sure you want to remove this image?',
																						'great-day-improvements'
																					)
																				);
																			if (
																				toDelete
																			) {
																				const arrayCopy =
																					[
																						...contactContent,
																					];
																				arrayCopy[
																					index
																				] =
																				{
																					...arrayCopy[
																					index
																					],
																					imageID:
																						'',
																					imageURL:
																						'',
																					imageAlt:
																						'',
																					imageWidth:
																						'',
																					imageHeight:
																						'',
																				};
																				setAttributes(
																					{
																						contactContent:
																							arrayCopy,
																					}
																				);
																			}
																		}
																	}}
																	aria-label="Remove image"
																></i>
															</Tooltip>
														</div>
														<img
															width={
																contact.imageWidth
															}
															height={
																contact.imageHeight
															}
															src={contact.imageURL}
															alt={contact.imageAlt}
														/>
													</div>
												)}
												{!contact.imageURL && (
													<MediaUpload
														onSelect={(item) => {
															const arrayCopy = [
																...contactContent,
															];
															arrayCopy[
																index
															].imageID = item.id;
															arrayCopy[
																index
															].imageURL = item.url;
															arrayCopy[
																index
															].imageAlt = item.alt;
															arrayCopy[
																index
															].imageWidth =
																item.width;
															arrayCopy[
																index
															].imageHeight =
																item.height;
															setAttributes({
																contactContent:
																	arrayCopy,
															});
														}}
														allowedTypes={['image']}
														value={contact.imageURL}
														render={({ open }) => (
															<div className="upload-wrap">
																<Button
																	onClick={open}
																	className="button media_and_text__upload_btn"
																>
																	{__(
																		'Upload Image',
																		'great-day-improvements'
																	)}
																</Button>
															</div>
														)}
													/>
												)}
											</div>
										)}
									
								</div>
							);
						})}
					</div>
					<div className="contact-us-form">
							{showFormHeading && (
									<RichText
										tagName="h2"
										placeholder={__('Enter Heading', 'great-day-improvements')}
										value={formHeading}
										onChange={(value) =>
											setAttributes({ formHeading: value })
										}
										className="form-section-heading"
										style={formHeadingStyle}
										
									/>
								)}
								{showFormSubHeading && (
									<RichText
										tagName="p"
										placeholder={__('Enter sub heading', 'great-day-improvements')}
										value={formSubHeading}
										onChange={(value) =>
											setAttributes({ formSubHeading: value })
										}
										className="form-sub-heading"
										style={formDesctyle}
									/>
								)}
						<InnerBlocks
							allowedBlocks={['custom-contact-form/contact-form']}
							template={[
								['custom-contact-form/contact-form']
							]}
							templateLock="all"
						/>
					</div>
				</div>
			</div>
		</Fragment>
	);
}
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
import { InspectorControls, MediaUpload, PanelColorSettings, __experimentalPanelColorGradientSettings as PanelColorGradientSettings,  MediaUploadCheck, RichText, useBlockProps } from '@wordpress/block-editor';

/**
 * React hook that is used to mark the components element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/components/
 */
import { PanelBody, Button, Tooltip, ToggleControl , TextControl } from '@wordpress/components';

import { Fragment, useEffect, useState } from '@wordpress/element';

import clsx from 'clsx';

import './editor.scss';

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
export default function Edit({ attributes, setAttributes, clientId, className, isSelected }) {
	const {
		blockID,
		images,
		backgroundColor
	} = attributes;

	const [currentSlide, setCurrentSlide] = useState(0);

	if (!blockID) {
		setAttributes({ blockID: `block-${clientId}` });
	}

	const classes = clsx(
		className,
		'header-top',
	);

	const blockStyle = {};
	backgroundColor && ( blockStyle.backgroundColor = backgroundColor );

	const blockProps = useBlockProps( {
		className: classes,
		style: blockStyle
	} );

	const moveImageUp = (index) => {
		if (index === 0) return;
		const newCards = [...images];
		[newCards[index], newCards[index - 1]] = [newCards[index - 1], newCards[index]];
		setAttributes({ images: newCards });
	}

	const moveImageDown = (index) => {
		if (index === images.length - 1) return;
		const newCards = [...images];
		[newCards[index], newCards[index + 1]] = [newCards[index + 1], newCards[index]];
		setAttributes({ images: newCards });
	}

	const addImage = () => {
		const newImages = [...images];
		newImages.push({ id: '', url: '', alt: '' });
		setAttributes({ images: newImages });
	}

	const initList = () => {
		setAttributes({			
			images: [
				...images,
				{
					id: '',
					url: '',
					alt: ''
				}
			]
		});
	}

	useEffect(() => {
		if (0 === images.length) {
			initList();
		}
	}, []);

	return (
		<Fragment>
			<InspectorControls>
				{ images.length > 0 && images.map((item, index) => {
					if ( currentSlide !== index ) {
						return false;
					}
					return (
						<PanelBody key={`panel-${index}`} title={__('Item ', 'great-day-improvements') + (index + 1)}>
							<TextControl
								type="url"
								label={ __('Link URL','great-day-improvements') }
								placeholder={ __('https://google.com','great-day-improvements') }
								value={item.logolink}
								onChange={ (value) => {
									const arrayCopy = [...images];
									arrayCopy[index].logolink = value;
									setAttributes(
										{
											images: arrayCopy,
										}
									);
								} }
							/>
							<ToggleControl
								label={ __( 'Open in New Tab','great-day-improvements') }
								checked={item.linkTarget}
								onChange={ (value) => {
									const arrayCopy = [...images];
									arrayCopy[index].linkTarget = value;
									setAttributes(
										{
											images: arrayCopy,
										}
									);
								} }
							/>
						</PanelBody>
					);
				} ) }
			</InspectorControls>
			<InspectorControls group="styles">
				<div className="great-day-improvements-block-sidebar">
					<PanelColorSettings
						title={ __( 'Color Settings', 'great-day-improvements' ) }
						colorSettings={ [
							{
								value: backgroundColor,
								onChange: ( value ) => {
									setAttributes( { backgroundColor: value } );
								},
								label: __( 'Background Color', 'great-day-improvements' ),
								enableAlpha: true
							},
						] }
						initialOpen={ true }
					/>
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<div className="container">
					<div className="header-top-brands-list__inner">
						<div className="header-top-brands-list__media">
							{ images.length > 0 && (
								images.map((item, index) => {
									return (
										<div className="header-top-brands-list__item show-items-hover-wrap" key={index} onClick={() => setCurrentSlide(index)}>
											<div className="item-action-wrap ex-small-icons">
												{ images.length > 1 && index !== 0  && (
													<div className="move-item" onClick={() => moveImageUp(index)}>
														<Tooltip text={__("Move Left", "great-day-improvements")}>
															<span className="dashicons dashicons-arrow-left-alt2 move-left" aria-hidden="true"></span>
														</Tooltip>
													</div>
												) }
												{ images.length > 1 && index !== images.length - 1 && (
													<div className="move-item" onClick={() => moveImageDown(index)}>
														<Tooltip text={__("Move Right", "great-day-improvements")}>
															<span className="dashicons dashicons-arrow-right-alt2 move-right" aria-hidden="true"></span>
														</Tooltip>
													</div>
												) }
												{ images.length > 1 && index !== 0  && (
												<Tooltip text={__("Remove Item", "great-day-improvements")}>
													<i
														className="dashicons dashicons-no-alt remove-item"
														onClick={() => {
															let toDelete = confirm(__('Are you sure you want to delete this item?', 'great-day-improvements'));
															if (true === toDelete) {
																const newImages = images.filter((item, i) => i !== index);
																setAttributes({ images: newImages });
															}
														}}
													></i>
												</Tooltip>
												)}
											</div>
											{ '' !== item.url ? (
												<div className="image-preview image-controle-visible-hover">
													<div className="image-controls icon-center-fixed ex-small-icons">
														<MediaUploadCheck>
															<MediaUpload
																onSelect={(media) => {
																	const newImages = [...images];
																	newImages[index].id = media.id;
																	newImages[index].url = media.url;
																	newImages[index].alt = media.alt || media.title;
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
														<Tooltip text={__("Remove Image", "great-day-improvements")}>
															<i
																className="dashicons dashicons-no-alt remove-image"
																onClick={() => {
																	const newImages = [...images];
																	newImages[index].id = '';
																	newImages[index].url = '';
																	newImages[index].alt = '';
																	setAttributes({ images: newImages });
																}}
															></i>
														</Tooltip>
													</div>
													<img className="header-top-brands-list__image" src={item.url} alt={item.alt}/>
												</div>
											) : (
												<MediaUploadCheck>
													<MediaUpload
														onSelect={(media) => {
															const newImages = [...images];
															newImages[index].id = media.id;
															newImages[index].url = media.url;
															newImages[index].alt = media.alt || media.title;
															setAttributes({ images: newImages });
														}}
														allowedTypes={['image']}
														render={({ open }) => (
															<Button onClick={open} className="button is-secondary">
																{__('Add Image', 'great-day-improvements')}
															</Button>
														)}
													/>
												</MediaUploadCheck>
											) }
										</div>
									);
								})
							) }
							{ isSelected && (
								<div className='add-item-wrap small-icon'>
									<Tooltip text={__("Add New Item", "great-day-improvements")}>
										<i onClick={addImage} className="dashicons dashicons-plus add-new-item" aria-hidden="true"></i>
									</Tooltip>
								</div>
							)}	
						</div>
					</div>
				</div>
			</div>
		</Fragment>
	);
}

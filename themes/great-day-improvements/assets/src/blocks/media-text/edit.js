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
		layout,
		sectionTitle,
		sectionDesc,
		showTitle,
		imageID,
		imageURL,
		imageAlt,
		imageWidth,
		imageHeight,
		headingColor,
		descColor,
		bgColor,
		shapeColor,
		htmlAnchor
	} = attributes;
	setAttributes({ blockID: `block-${clientId}` });

	useEffect(() => {
	}, []);

	const classes = clsx(
		className, 
		'media-text-section',
		layout === 'layout1' ? 'layout1' : '',
		layout === 'layout2' ? 'layout2' : '',
		layout === 'layout3' ? 'layout3' : '',
		layout === 'layout4' ? 'layout4' : '',
		layout === 'layout5' ? 'layout5 has_bg_color' : '',
		bgColor && 'has_bg_color'
	);

	const headingStyle = {};
	if( layout === 'layout5' ) {
		headingStyle.color = headingColor || 'var(--wp--preset--color--white)';
	}
	else if (headingColor) {
		headingStyle.color = headingColor;
	}


	const descStyle = {};
	if( layout === 'layout5' ) {
		descStyle.color = descColor || 'var(--wp--preset--color--white)';
	}
	else if (descColor) {
		descStyle.color = descColor;
	}

	const boxBgStyle = {
		"--shape-color": shapeColor || "var(--wp--preset--color--primary)"
	};
	
	if( layout === 'layout5' ) {
		boxBgStyle.backgroundColor = bgColor || 'var(--wp--preset--color--secondary)';
	}
	else if (bgColor) {
		boxBgStyle.backgroundColor = bgColor 
	}

	const blockProps = useBlockProps({
		className: classes,
		style: boxBgStyle
	});

	return (
		<Fragment>
			<InspectorControls>
				<div className="great-day-improvements-block-sidebar">
					<PanelBody title={__("Layout Settings", "great-day-improvements")} initialOpen={true}>
                        <div className="setting-row">
                            <div className="block-style-group">
                                <Button
                                    className={
                                        "layout1" === layout ? "button active" : "button"
                                    }
                                    onClick={() => {
                                                    setAttributes({
                                                        layout: "layout1",
                                                    });
                                                }}
                                    value="layout1"
                                    >
                                    <div
                                        style={{
                                            backgroundImage: `url('/wp-content/themes/great-day-improvements/assets/library/img/block-layouts/media-text-layout-1.png')`,
                                            backgroundSize: "95%",
                                            backgroundPosition: "center"
                                        }}
                                    ></div>
                                    <label htmlFor="layout 1 settings">
                                        {__("Layout 1", "great-day-improvements")}
                                    </label>
                                </Button>
                                <Button
                                    className={
                                        "layout2" === layout ? "button active" : "button"
                                    }
                                    onClick={() => {
                                        setAttributes({
                                            layout: "layout2",
                                        });
                                    }}
                                    value="layout2"
                                    >
                                    <div
                                        style={{
                                            backgroundImage: `url('/wp-content/themes/great-day-improvements/assets/library/img/block-layouts/media-text-layout-2.png')`,
                                                    backgroundSize: "95%",
                                                    backgroundPosition: "center",
                                            }}
                                        ></div>
                                    <label htmlFor="layout 2 settings">
                                        {__("Layout 2", "great-day-improvements")}
                                    </label>
                                </Button>
								<Button
                                    className={
                                        "layout3" === layout ? "button active" : "button"
                                    }
                                    onClick={() => {
                                        setAttributes({
                                            layout: "layout3",
                                        });
                                    }}
                                    value="layout3"
                                    >
                                    <div
                                        style={{
                                            backgroundImage: `url('/wp-content/themes/great-day-improvements/assets/library/img/block-layouts/media-text-layout-3.png')`,
                                                    backgroundSize: "95%",
                                                    backgroundPosition: "center",
                                            }}
                                        ></div>
                                    <label htmlFor="layout 3 settings">
                                        {__("Layout 3", "great-day-improvements")}
                                    </label>
                                </Button>
								<Button
                                    className={
                                        "layout4" === layout ? "button active" : "button"
                                    }
                                    onClick={() => {
                                        setAttributes({
                                            layout: "layout4",
                                        });
                                    }}
                                    value="layout4"
                                    >
                                    <div
                                        style={{
                                            backgroundImage: `url('/wp-content/themes/great-day-improvements/assets/library/img/block-layouts/media-text-layout-4.png')`,
                                                    backgroundSize: "95%",
                                                    backgroundPosition: "center",
                                            }}
                                        ></div>
                                    <label htmlFor="layout 4 settings">
                                        {__("Layout 4", "great-day-improvements")}
                                    </label>
                                </Button>
								<Button
                                    className={
                                        "layout5" === layout ? "button active" : "button"
                                    }
                                    onClick={() => {
                                        setAttributes({
                                            layout: "layout5",
                                        });
                                    }}
                                    value="layout5"
                                    >
                                    <div
                                        style={{
                                            backgroundImage: `url('/wp-content/themes/great-day-improvements/assets/library/img/block-layouts/media-text-layout-5.png')`,
                                                    backgroundSize: "95%",
                                                    backgroundPosition: "center",
                                            }}
                                        ></div>
                                    <label htmlFor="layout 5 settings">
                                        {__("Layout 5", "great-day-improvements")}
                                    </label>
                                </Button>
                            </div>
                        </div>
                    </PanelBody>
					<PanelBody
						title={__('Hide/show Settings', 'great-day-improvements')}
						initialOpen={false}
					>
						<ToggleControl
							label={ __( 'Show Heading', 'great-day-improvements' ) }
							checked={ showTitle }
							onChange={ ( value ) =>
								setAttributes( { showTitle: value } )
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
						title={ __( 'Color Settings', 'great-day-improvements' ) }
						colorSettings={ [
							{
								value: bgColor,
								onChange: ( value ) => {
									setAttributes( { bgColor: value } );
								},
								label: __( 'Box Background Color', 'great-day-improvements' ),
							},
							{
								value: headingColor,
								onChange: ( value ) => {
									setAttributes( { headingColor: value } );
								},
								label: __( 'Heading Color', 'great-day-improvements' ),
							},
							{
								value: descColor,
								onChange: ( color ) =>
									setAttributes( { descColor: color } ),
								label: __( 'Description Color', 'great-day-improvements' ),
							},
							...(layout === 'layout1' || layout === 'layout3' ? [
								{
									value: shapeColor,
									onChange: ( color ) =>
										setAttributes( { shapeColor: color } ),
									label: __( 'Shape Color', 'great-day-improvements' ),
								},
							] : []),
						] }
						initialOpen={ true }
					/>
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<div className="container">
					<div className="media-text-inner">
						<div class="left-part great-day-improvements-block-control image-preview image-controle-visible-hover">
							{ imageURL ? (
								<>
									<div className="image-controls icon-center-fixed">
										<MediaUploadCheck>
											<MediaUpload
												onSelect={ ( item ) => {
													setAttributes( {
														imageID: item.id,
														imageURL: item.url,
														imageAlt: item.alt,
														imageWidth: item.width,
														imageHeight:
															item.height,
													} );
												} }
												allowedTypes={ [ 'image' ] }
												value={ imageID }
												render={ ( { open } ) => {
													return (
														<Tooltip
															text={ __(
																'Edit Image',
																'great-day-improvements'
															) }
														>
															<i
																className="dashicons dashicons-edit edit-image"
																onClick={ open }
																role="button"
																tabIndex="0"
																aria-label="Edit image"
																onKeyDown={ (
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
																} }
															></i>
														</Tooltip>
													);
												} }
											/>
										</MediaUploadCheck>
										<Tooltip
											text={ __(
												'Remove Image',
												'great-day-improvements'
											) }
										>
											<i
												className="dashicons dashicons-no-alt remove-image"
												onClick={ () => {
													setAttributes( {
														imageID: '',
														imageURL: '',
														imageAlt: '',
														imageWidth: '',
														imageHeight: '',
													} );
												} }
												role="button"
												tabIndex="0"
												aria-label="Remove image"
												onKeyDown={ ( event ) => {
													if (
														event.key === 'Enter' ||
														event.key === ' '
													) {
														event.preventDefault();
														event.currentTarget.click();
													}
												} }
											></i>
										</Tooltip>
									</div>
									<img
										loading="lazy" width={ imageWidth }
										height={ imageHeight }
										src={ imageURL }
										alt={ imageAlt ? imageAlt : 'Thumbnail' }
									/>
								</>
							) : (
								<MediaUploadCheck>
									<MediaUpload
										onSelect={ ( item ) => {
											setAttributes( {
												imageID: item.id,
												imageURL: item.url,
												imageAlt: item.alt,
												imageWidth: item.width,
												imageHeight: item.height,
											} );
										} }
										allowedTypes={ [ 'image' ] }
										value={ imageURL }
										render={ ( { open } ) => (
											<Button
												onClick={ open }
												className="button"
											>
												{ __(
													'Upload Image',
													'great-day-improvements'
												) }
											</Button>
										) }
									/>
								</MediaUploadCheck>
							) }
						</div>
						<div class="right-part">
							{ showTitle && (
								<RichText
									tagName="h2"
									placeholder={__('Enter Heading', 'great-day-improvements')}
									value={sectionTitle}
									onChange={(value) =>
										setAttributes({ sectionTitle: value })
									}
									className="section-heading"
									style={ headingStyle }
								/>
							) }
							<RichText
								tagName="p"
								placeholder={__('Enter Description', 'great-day-improvements')}
								value={sectionDesc}
								onChange={(value) =>
									setAttributes({ sectionDesc: value })
								}
								className="section-desc"
								style={ descStyle }
							/>
						</div>
					</div>
				</div>
			</div>
		</Fragment>
	);
}

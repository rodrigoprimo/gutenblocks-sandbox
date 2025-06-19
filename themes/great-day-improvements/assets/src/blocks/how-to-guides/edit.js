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

import ServerSideRender from '@wordpress/server-side-render';

/**
 * React hook that is used to mark the components element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/components/
 */
import {
	PanelBody,
	RangeControl,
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
		heading,
		showHeading,
		headingColor,
		boxBgColor,
		postLimit,
		getMoreGuidesUrl,
		showButton

	} = attributes;
	setAttributes({ blockID: `block-${clientId}` });

	const classes = clsx(
		className, 
		'service-locator-footer-top',
		boxBgColor && 'has_bg_color'
	);

	const headingStyle = {};
	headingColor && (headingStyle.color = headingColor);
	
	const boxBackgroundStyle={};
	boxBgColor && (boxBackgroundStyle.backgroundColor = boxBgColor);

	const blockProps = useBlockProps({
		className: classes,
		style: boxBackgroundStyle
	});

	return (
		<Fragment>
			<InspectorControls>
				<div className="great-day-improvements-block-sidebar">
				<PanelBody
						title={__('Settings', 'great-day-improvements')}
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
							label={__('Show Button', 'great-day-improvements')}
							checked={showButton}
							onChange={(value) =>
								setAttributes({ showButton: value })
							}
						/>
						 <RangeControl
						label="Number of Guides"
						value={postLimit}
						onChange={(newLimit) => setAttributes({ postLimit: newLimit })}
						min={1}
						max={20}
						/>
						    <TextControl
        label={__('Get More Guides URL', 'great-day-improvements')}
        value={getMoreGuidesUrl}
        onChange={(newUrl) => setAttributes({ getMoreGuidesUrl: newUrl })}
        placeholder="Enter the URL for 'Get More Guides' button"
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
								value: boxBgColor,
								onChange: (value) => {
									setAttributes({ boxBgColor: value });
								},
								label: __('Box Background Color', 'great-day-improvements'),
							},
						]}
						initialOpen={true}
					/>
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<div className="service-locator-footer-top-inner">
					<div className="container">
						{ showHeading  && (
							<div className='service-locator-footer-top-title'>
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
							</div>
						)}
						<ServerSideRender
							block="great-day-improvements/how-to-guides"
							attributes={{
								blockID,
								heading,
								showHeading,
								headingColor,
								boxBgColor,
								postLimit,
								getMoreGuidesUrl,
								showButton
							}}
						/>
						
					</div>
				</div>
			</div>
		</Fragment>
	);
}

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
	BaseControl
} from '@wordpress/components';

/**
 * React hook that is used to mark the packages element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-element/
 */
import { WPElement, useEffect, Fragment } from '@wordpress/element';

import clsx from 'clsx';
import './editor.scss';

import layout1 from '../../../images/layout1.png';
import layout2 from '../../../images/layout2.png';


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
		desc,
		showHeading,
		showDesc,
		bgColor,
		headingColor,
		descColor,
		linkTextColor,
		layout,
	} = attributes;
	setAttributes({ blockID: `block-${clientId}` });

	const classes = clsx(
		className, 
		'browse-locations-section',
		bgColor && 'has_bg_color',
		layout
	);

	const blockStyle = {};
	if (bgColor) {
		blockStyle.backgroundColor = bgColor;
	}

	const headingStyle = {};
	if (headingColor) {
		headingStyle.color = headingColor;
	}

	const descStyle = {};
	if (descColor) {
		descStyle.color = descColor;
	}

	const linkTextStyle = {};
	if (linkTextColor) {
		linkTextStyle.color = linkTextColor;
	}

	const blockProps = useBlockProps({
		className: classes,
		style: blockStyle,
	});

	const layoutOptions = [
        { label: 'Layout 1', value: 'layout-1', image: layout1 },
        { label: 'Layout 2', value: 'layout-2', image: layout2 },
    ];

	const handleLayoutChange = (selectedLayout) => {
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
							label={__('Show Description', 'great-day-improvements')}
							checked={showDesc}
							onChange={(value) =>
								setAttributes({ showDesc: value })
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
							{
								value: headingColor,
								onChange: (value) => {
									setAttributes({ headingColor: value });
								},
								label: __('Heading Color', 'great-day-improvements'),
							},
							{
								value: descColor,
								onChange: (value) => {
									setAttributes({ descColor: value });
								},
								label: __('Sub Heading Color', 'great-day-improvements'),
							},
							{
								value: linkTextColor,
								onChange: (value) => {
									setAttributes({ linkTextColor: value });
								},
								label: __('Link Text Color', 'great-day-improvements'),
							},
						]}
						initialOpen={true}
					/>
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<div className="browse-locations-section-inner">
					<div className="container">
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
						{showDesc && (
							<RichText
								tagName="p"
								placeholder={__('Enter Sub Heading', 'great-day-improvements')}
								value={desc}
								onChange={(value) =>
									setAttributes({ desc: value })
								}
								className="section-sub-heading"
								style={descStyle}
							/>
						)}
						<div className="form-wrapper">
							<form>
								<div className="fields-wrapper">
									<input type="TEXT" id="service_type_layout_one" name="service_type" placeholder="Service Type" />		
									<input type="number" id="zip_code" name="zip_code" placeholder="Enter Your Zip Code" />
									<button type="submit">Search</button>
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>
		</Fragment>
	);
}

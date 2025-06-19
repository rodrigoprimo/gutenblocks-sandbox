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
	useBlockProps,
	PanelColorSettings,
} from '@wordpress/block-editor';

/**
 * React hook that is used to mark the components element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/components/
 */
import {
	Button,
	ButtonGroup,
	TextControl,
	ComboboxControl,
	SelectControl,
	Placeholder,
	PanelBody,
	ToggleControl,
	RangeControl,	
} from '@wordpress/components';

/**
 * React hook that is used to mark the server side render element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-server-side-render/
 */
import ServerSideRender from "@wordpress/server-side-render";

/**
 * React hook that is used to mark the packages element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-element/
 */
import { WPElement, useEffect, useState, Fragment } from '@wordpress/element';
import apiFetch from '@wordpress/api-fetch';

import clsx from 'clsx';
import './editor.scss';

import archiveLayoutImg from "../../images/block-layouts/latest-news/archive.png";
import listingLayoutImg from "../../images/block-layouts/latest-news/listing.png";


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
		layout,	
		heading,
		orderBy,
		excludeSticky,
		service,
		brand,
		location,
		btnText,
		linkText,
		showHeading,
		showBtn,
		bgColor,
		headingColor,
		linkColor,
		titleColor,
		dateColor,
		separatorColor,
		postLimit,
		htmlAnchor,
		linkIconColor
	} = attributes;

	const classes = clsx(
		className, 
		'latest-news-section',
		bgColor && 'has_bg_color',
		layout || 'listing-layout'
	);

	const blockStyle = {
		"--title-separator-color": separatorColor || "#747474",
		"--latest-news-link-icon-color": linkIconColor || "var(--wp--preset--color--orange)"
	};
	if (bgColor) {
		blockStyle.backgroundColor = bgColor;
	}

	const headingStyle = {};
	if (headingColor) {
		headingStyle.color = headingColor;
	}

	const linkStyle = {};
	if (linkColor) {
		linkStyle.color = linkColor;
	}

	const titleStyle = {};
	if (titleColor) {
		titleStyle.color = titleColor;
	}

	const dateStyle = {};
	if (dateColor) {
		dateStyle.color = dateColor;
	}

	const blockProps = useBlockProps({
		className: classes,
		style: blockStyle,
	});	

	const [serviceOption, setServiceOption] = useState([]);
	const [brandOption, setBrandOption] = useState([]);
	const [locationOption, setLocationOption] = useState([]);

	const getFilterOptions = async (itemType, selectedItem, searchTerm ) => {
		let query = `/wp/v2/${itemType}?per_page=99`;
		if ( searchTerm ) {
			query += `&search=${searchTerm}`;
		}
		query += 'brands' === itemType ? `&_fields=id,title` : `&_fields=id,name`;
		const response = await apiFetch({ path: query });
		let options = [];
		if ( 'brands' === itemType ) {
			options = response.map(post => ({ value: post.id, label: post.title.rendered }));
		} else {
			options = response.map(term => ({ value: term.id, label: term.name }));
		}

		if ( selectedItem && selectedItem.value && ! options.find( opt => opt.value == selectedItem.value ) ) {
			options.push({ value: selectedItem.value, label: selectedItem.label });
		}
		if ( 'service-type' === itemType ) {
			setServiceOption(options);
		} else if ( 'brands' === itemType ) {
			setBrandOption(options);
		} else if ( 'locations' === itemType ) {
			setLocationOption(options);
		}
	};

	useEffect(() => {
		getFilterOptions( 'service-type', service, '' );
		getFilterOptions( 'brands', brand, '' );
		getFilterOptions( 'locations', location, '' );
	}, []);

	const commonLayoutControl = (
		<>
			<div className="layout-control-wrapper blog-posts-layout-control">
				<span className="layout-control-label">
					{__("Layout", "great-day-improvements")}
				</span>
				<ButtonGroup>
					<Button		
						isPrimary={layout === "listing-layout"}		
						onClick={() => setAttributes({ layout: "listing-layout" })}
					>
						<div
							style={{
								backgroundImage: `url(${listingLayoutImg})`,
								backgroundSize: "105%",
								backgroundPosition: "center",
							}}
						>
						</div>
					</Button>
					<Button
						isPrimary={layout === "column-layout"}
						onClick={() => setAttributes({ layout: "column-layout" })}
					>
						<div
							style={{
								backgroundImage: `url(${archiveLayoutImg})`,
								backgroundSize: "105%",
								backgroundPosition: "center",
							}}
						>
						</div>
					</Button>
				</ButtonGroup>
			</div>
		</>
	);

	if ( ! layout ) {
		return (
			<Placeholder
				label={__("Select a Layout Type","great-day-improvements")}
			>
				{commonLayoutControl}
			</Placeholder>
		);
	}

	return (
		<Fragment>
			<InspectorControls>
				<div className="great-day-improvements-block-sidebar">
					<PanelBody
						title={__('Settings', 'great-day-improvements')}
						initialOpen={true}
					>
						{commonLayoutControl}
						<RangeControl
                            label="Number of Posts"
                            value={postLimit}
                            onChange={(newLimit) => setAttributes({ postLimit: newLimit })}
                            min={1}
                            max={20}
                        />
						<SelectControl
							label={__("Order By", "great-day-improvements")}
							value={orderBy}
							options={[
								{
									label: __("Newest to Oldest", "great-day-improvements"),
									value: "date_desc",
								},
								{
									label: __("Oldest to Newest", "great-day-improvements"),
									value: "date_asc",
								},
								{
									label: __("A to Z", "great-day-improvements"),
									value: "title_asc",
								},
								{
									label: __("Z to A", "great-day-improvements"),
									value: "title_desc",
								},							
							]}
							onChange={(value) => {
								setAttributes({ orderBy: value });
							}}
						/>
						<ToggleControl
							label={__('Exclude Sticky News', 'great-day-improvements')}
							checked={excludeSticky}
							onChange={(value) =>
								setAttributes({ excludeSticky: value })
							}
						/>
						<ComboboxControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							label="Service"
							value={ service.value }
							onChange={ (s) => {
								const serviceLabel = null !== s ? serviceOption.find( opt => opt.value === s).label : s;
								setAttributes({ service: { "value" : s, "label": serviceLabel } });
							} }
							options={ serviceOption }
							onFilterValueChange={ ( inputValue ) => {
								if ( inputValue.length > 2 ) {
									getFilterOptions('service-type', service, inputValue );
								} else if ( null === inputValue || '' === inputValue ) {
									getFilterOptions('service-type', service, '' );
								}
							}}
						/>
						<ComboboxControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							label="Brand"
							value={ brand.value }
							onChange={ (s) => {
								const brandLabel = null !== s ? brandOption.find( opt => opt.value === s).label : s;
								setAttributes({ brand: { "value" : s, "label": brandLabel } });
							} }
							options={ brandOption }
							onFilterValueChange={ ( inputValue ) => {
								if ( inputValue.length > 2 ) {
									getFilterOptions('brands', brand, inputValue );
								} else if ( null === inputValue || '' === inputValue ) {
									getFilterOptions('brands', brand, '' );
								}
							}}
						/>
						<ComboboxControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							label="Location"
							value={ location.value }
							onChange={ (s) => {
								const locationLabel = null !== s ? locationOption.find( opt => opt.value === s).label : s;
								setAttributes({ location: { "value" : s, "label": locationLabel } });
							} }
							options={ locationOption }
							onFilterValueChange={ ( inputValue ) => {
								if ( inputValue.length > 2 ) {
									getFilterOptions('locations', location, inputValue );
								} else if ( null === inputValue || '' === inputValue ) {
									getFilterOptions('locations', location, '' );
								}
							}}
						/>
						{ 'column-layout' === layout && (
							<TextControl
								label={__('Link Text', 'great-day-improvements')}
								type="string"
								value={linkText}
								onChange={(value) => setAttributes({ linkText: value })}
							/>
						)}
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
							label={__('Show Link', 'great-day-improvements')}
							checked={showBtn}
							onChange={(value) =>
								setAttributes({ showBtn: value })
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
								value: linkColor,
								onChange: (value) => {
									setAttributes({ linkColor: value });
								},
								label: __('Arrow Link Color', 'great-day-improvements'),
							},
							{
								value: titleColor,
								onChange: (value) => {
									setAttributes({ titleColor: value });
								},
								label: __('Title Color', 'great-day-improvements'),
							},
							{
								value: dateColor,
								onChange: (value) => {
									setAttributes({ dateColor: value });
								},
								label: __('Date Color', 'great-day-improvements'),
							},
							{
								value: separatorColor,
								onChange: (color) =>
									setAttributes({ separatorColor: color }),
								label: __('Title Separator Color', 'great-day-improvements'),
							},
							{
								value: linkIconColor,
								onChange: (color) =>
									setAttributes({ linkIconColor: color }),
								label: __('Link Icon Color', 'great-day-improvements'),
							}
						]}
						initialOpen={true}
					/>
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<div className="latest-news-section-inner">
					<div className="container">
						{(showHeading || showBtn) && (
							<div className='section-top'>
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
								{(showBtn && 'listing-layout' === layout) && (
									<RichText
										tagName="p"
										placeholder={__('Button', 'great-day-improvements')}
										value={btnText}
										onChange={(value) =>
											setAttributes({ btnText: value })
										}
										className="arrow-link"
										style={linkStyle}
									/>
								)}
							</div>
						)}
						<ServerSideRender
							block="great-day-improvements/latest-news"
							attributes={{
								layout,
								orderBy,
								excludeSticky,
								service,
								brand,
								location,								
								linkText,
								showHeading,
								showBtn,
								bgColor,
								headingColor,
								linkColor,
								titleColor,
								dateColor,
								separatorColor,
								postLimit,
								linkIconColor,
							}}
						/>
					</div>
				</div>
			</div>
		</Fragment>
	);
}

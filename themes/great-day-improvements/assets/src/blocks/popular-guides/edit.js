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
	PanelBody,
	ToggleControl,
	TextControl,
	RangeControl,
	SelectControl,
	ComboboxControl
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
import { WPElement, Fragment, useEffect, useState } from '@wordpress/element';
import apiFetch from '@wordpress/api-fetch';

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
		heading,
		postLimit,
		orderBy,
		service,
		brand,
		location,
		showHeading,
		sectionBgColor,
		headingColor,		
		cardBgColor,
		titleColor,
		labelBgColor,
		labelColor,
		linkIconColor
	} = attributes;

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

	const classes = clsx(
		className,
	);

	const blockProps = useBlockProps({
		className: classes,
	});

	return (
		<Fragment>
			<InspectorControls>
				<div className="great-day-improvements-block-sidebar">
				<PanelBody
						title={__('Settings', 'great-day-improvements')}
						initialOpen={true}
					>
						<TextControl
							label="Section Heading"
							value={heading}
							onChange={(newHeading) => setAttributes({ heading: newHeading })}
						/>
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
								{
									label: __("Random", "great-day-improvements"),
									value: "random",
								},
							]}
							onChange={(value) => {
								setAttributes({ orderBy: value });
							}}
						/>
						<div className='gdi-post-filter-options'>
							<label>Filter guides by taxonomies</label>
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
						</div>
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
					</PanelBody>
				</div>
			</InspectorControls>
			<InspectorControls group="styles">
				<div className="great-day-improvements-block-sidebar">
					<PanelColorSettings
						title={__('Color Settings', 'great-day-improvements')}
						colorSettings={[
							{
								value: sectionBgColor,
								onChange: (value) => {
									setAttributes({ sectionBgColor: value });
								},
								label: __('Section Background Color', 'great-day-improvements'),
							},
							{
								value: headingColor,
								onChange: (value) => {
									setAttributes({ headingColor: value });
								},
								label: __('Heading Color', 'great-day-improvements'),
							},
							{
								value: cardBgColor,
								onChange: (value) => {
									setAttributes({ cardBgColor: value });
								},
								label: __('Card Background Color', 'great-day-improvements'),
							},
							{
								value: titleColor,
								onChange: (value) => {
									setAttributes({ titleColor: value });
								},
								label: __('Title Color', 'great-day-improvements'),
							},
							{
								value: labelBgColor,
								onChange: (value) => {
									setAttributes({ labelBgColor: value });
								},
								label: __('Guide Label Background Color', 'great-day-improvements'),
							},
							{
								value: labelColor,
								onChange: (value) => {
									setAttributes({ labelColor: value });
								},
								label: __('Guide Label Text Color', 'great-day-improvements'),
							},
							{
								value: linkIconColor,
								onChange: (value) => {
									setAttributes({ linkIconColor: value });
								},
								label: __('Link Icon Color', 'great-day-improvements'),
							},
						]}
						initialOpen={true}
					/>
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<ServerSideRender
					block="great-day-improvements/popular-guides"
					attributes={{
						heading,
						postLimit,
						orderBy,
						service,
						brand,
						location,
						showHeading,
						sectionBgColor,
						headingColor,		
						cardBgColor,
						titleColor,
						labelBgColor,
						labelColor,
						linkIconColor,
					}}
				/>
			</div>
		</Fragment>
	);
}

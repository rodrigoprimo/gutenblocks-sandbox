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
	PanelColorSettings,
  	useBlockProps,
} from '@wordpress/block-editor';

/**
 * React hook that is used to mark the components element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/components/
 */
import {
	PanelBody,
	ToggleControl,
	RangeControl,
  	SelectControl,
  	TextControl,
	ComboboxControl
} from '@wordpress/components';

/**
 * React hook that is used to mark the server side render element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-server-side-render/
 */
import ServerSideRender from "@wordpress/server-side-render";
import apiFetch from '@wordpress/api-fetch';

/**
 * React hook that is used to mark the packages element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-element/
 */
import { WPElement, useEffect, useState, useRef } from '@wordpress/element';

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
		postLimit,
		orderBy,
		showBtn,
		titleColor,
		descColor,
		showDesc,
		isSticky,
		catColor,
		showCat,
		borderColor,
		service,
		brand,
		location,
		btnText,
		btnBgColor,
		btnTxtColor,
		autoPlay,
		arrowVisibility,
	} = attributes;

	const sliderRef = useRef(null);

	const classes = clsx(
		className
	);

	const blockProps = useBlockProps({
		className: classes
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

	// Monitor for changes to reinitialize Slick
	useEffect(() => {
		if ( 0 === serviceOption.length ) {
			getFilterOptions( 'service-type', service, '' );
		}
		if ( 0 === brandOption.length ) {
			getFilterOptions( 'brands', brand, '' );
		}
		if ( 0 === locationOption.length ) {
			getFilterOptions( 'locations', location, '' );
		}
		// Reinitialize Slick in the backend
		const initSlick = () => {
			if ( typeof jQuery !== 'undefined' && jQuery('.gdi-press-release--slider__items').length) {
			jQuery('.gdi-press-release--slider__items').not('.slick-initialized').slick({
				// Add any slick options here if needed
				dots: false,
				arrows: arrowVisibility,
				autoplay: autoPlay,
				infinite: true,
				slidesToShow: 1,
				slidesToScroll: 1,
			});
			}
		};
		setTimeout(initSlick, 1000);
	}, [
		postLimit,
		orderBy,
		showBtn,
		titleColor,
		descColor,
		showDesc,
		isSticky,
		catColor,
		showCat,
		borderColor,
		service,
		brand,
		location,
		btnText,
		btnBgColor,
		btnTxtColor,
		autoPlay,
		arrowVisibility,
	]); // Re-run effect when attributes change

	return (
		<div {...blockProps}>
			<InspectorControls>
				<div className="great-day-improvements-block-sidebar">
					<PanelBody
						title={__('Settings', 'great-day-improvements')}
						initialOpen={true}
					>
						
						<RangeControl
							label="Number of Posts"
							value={postLimit}
							onChange={(newLimit) => setAttributes({ postLimit: newLimit })}
							min={1}
							max={10}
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
							label={__('Fetch only sticky or featured press release', 'great-day-improvements')}
							checked={isSticky}
							onChange={(value) =>
								setAttributes({ isSticky: value })
							}
						/>
						{ showBtn && (
							<TextControl
								label="Button Text"
								value={btnText}
								onChange={(newTxt) => setAttributes({ btnText: newTxt })}
							/>
						)}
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
					</PanelBody>
					<PanelBody
						title={__('Hide/show Settings', 'great-day-improvements')}
						initialOpen={true}
					>
						<ToggleControl
							label={__('Show Category', 'great-day-improvements')}
							checked={showCat}
							onChange={(value) =>
								setAttributes({ showCat: value })
							}
						/>
						<ToggleControl
							label={__('Show Summary', 'great-day-improvements')}
							checked={showDesc}
							onChange={(value) =>
								setAttributes({ showDesc: value })
							}
						/>
						<ToggleControl
							label={__('Show Button', 'great-day-improvements')}
							checked={showBtn}
							onChange={(value) =>
								setAttributes({ showBtn: value })
							}
						/>
					</PanelBody>
          			<PanelBody
						title={__('Slider Settings', 'great-day-improvements')}
					>
						<ToggleControl
							label={__('AutoPlay', 'great-day-improvements')}
							checked={autoPlay}
							onChange={(value) =>
								setAttributes({ autoPlay: value })
							}
						/>
						<ToggleControl
							label={__('Arrows Visibility', 'great-day-improvements')}
							checked={arrowVisibility}
							onChange={(value) =>
								setAttributes({ arrowVisibility: value })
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
								value: catColor,
								onChange: (value) => {
									setAttributes({ catColor: value });
								},
								label: __('Category Color', 'great-day-improvements'),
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
								onChange: (value) => {
									setAttributes({ descColor: value });
								},
								label: __('Summary Color', 'great-day-improvements'),
							},
							{
								value: btnBgColor,
								onChange: (value) => {
									setAttributes({ btnBgColor: value });
								},
								label: __('Button Background Color', 'great-day-improvements'),
							},
              				{
								value: btnTxtColor,
								onChange: (value) => {
									setAttributes({ btnTxtColor: value });
								},
								label: __('Button Text Color', 'great-day-improvements'),
							},
							{
								value: borderColor,
								onChange: (value) => {
									setAttributes({ borderColor: value });
								},
								label: __('Bottom Border Color', 'great-day-improvements'),
							}
						]}
						initialOpen={true}
					/>
				</div>
			</InspectorControls>
			<div ref={sliderRef} className="slick-slider-backend">
				<ServerSideRender
					block="great-day-improvements/press-release-slider"
					attributes={{
						postLimit,
						orderBy,
						showBtn,
						titleColor,
						descColor,
						showDesc,
						isSticky,
						catColor,
						showCat,
						borderColor,
						service,
						brand,
						location,
						btnText,
						btnBgColor,
						btnTxtColor,
					}}
				/>
      		</div>
		</div>
	);
}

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
import { WPElement, useEffect, useRef } from '@wordpress/element';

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
		showHeading,
		showBtn,
		bgColor,
		headingColor,
		titleColor,
		descColor,
		btnBgColor,
		btnTxtColor,
		autoPlay,
		arrowVisibility,
		dotsVisibility,
		iconColor,
	} = attributes;

  	const sliderRef = useRef(null);

  	const blockStyle = {
		"--our-brands-slider-icons-color": iconColor || "var(--wp--preset--color--black)"
	};

  const classes = clsx(
		className
	);

  const blockProps = useBlockProps({
		className: classes,
		style: blockStyle
	});

  // Monitor for changes to reinitialize Slick
  useEffect(() => {
     // Reinitialize Slick in the backend
      const initSlick = () => {
        if ( typeof jQuery !== 'undefined' && jQuery('.gdi-about-brands--slider__wrapper').length) {
          jQuery('.gdi-about-brands--slider__wrapper').not('.slick-initialized').slick({
            // Add any slick options here if needed
            dots: dotsVisibility,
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
    heading,
    postLimit,
    orderBy,
	showHeading,
	showBtn,
	bgColor,
	headingColor,
	titleColor,
	descColor,
	btnBgColor,
	btnTxtColor,
	autoPlay,
	arrowVisibility,
	dotsVisibility,
	iconColor,
  ]); // Re-run effect when attributes change

	return (
		<div {...blockProps}>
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
									label: __("Menu Order", "great-day-improvements"),
									value: "menu_order",
								},								
							]}
							onChange={(value) => {
								setAttributes({ orderBy: value });
							}}
						/>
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
						<ToggleControl
							label={__('Dots Visibility', 'great-day-improvements')}
							checked={dotsVisibility}
							onChange={(value) =>
								setAttributes({ dotsVisibility: value })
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
								label: __('Description Color', 'great-day-improvements'),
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
							  value: iconColor,
							  onChange: (value) => {
								  setAttributes({ iconColor: value });
							  },
							  label: __('Slider Arrows and Dots Color', 'great-day-improvements'),
						  	}	
						]}
						initialOpen={true}
					/>
				</div>
			</InspectorControls>
			<div ref={sliderRef} className="slick-slider-backend">
				<ServerSideRender
					block="great-day-improvements/our-brands"
					attributes={{
					heading,
					postLimit,
					orderBy,
					showHeading,
					showBtn,
					bgColor,
					headingColor,
					titleColor,
					descColor,
					btnBgColor,
					btnTxtColor,
					autoPlay,
					arrowVisibility,
					dotsVisibility,
					iconColor,
					}}
				/>
      		</div>
		</div>
	);
}

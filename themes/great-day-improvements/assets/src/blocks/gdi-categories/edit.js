/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-i18n/
 */
import { __ } from "@wordpress/i18n";

/**
 * React hook that is used to mark the block wrapper element.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-block-editor/
 */
import {
	RichText,
	InspectorControls,
	__experimentalPanelColorGradientSettings as PanelColorGradientSettings,
	useBlockProps,
} from "@wordpress/block-editor";

/**
 * React hook that is used to mark the components element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/components/
 */
import {
	Button,
	Tooltip,
	PanelBody,
	ToggleControl,
	RangeControl,
	Placeholder,
	RadioControl,
	SelectControl,
	ButtonGroup,
	TextControl,
	ComboboxControl,
} from "@wordpress/components";
  
import { useEffect, useState } from "@wordpress/element";

/**
 * React hook that is used to mark the server side render element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-server-side-render/
 */

import ServerSideRender from "@wordpress/server-side-render";
import apiFetch from '@wordpress/api-fetch';

import clsx from "clsx";

import singleCatLayoutImg from "../../images/block-layouts/gdi-categories/single-cat.png";
import multiCatLayoutImg from "../../images/block-layouts/gdi-categories/multi-cat.png";

/**	
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @param  root0
 * @param  root0.attributes
 * @param  root0.attributes.heading
 * @param  root0.setAttributes
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#edit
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
		taxonomy,
		bgColor,
		textColor,
		borderColor,		
	} = attributes;	

	const classes = clsx(
		className,
		"post-cat-wrapper",
		bgColor && "has_bg_color",
		layout && "wrapper-" + layout
	);

	const blockStyle = {};
	if (bgColor) {
	  blockStyle.backgroundColor = bgColor;
	}

	const blockProps = useBlockProps({
		className: classes,
		style: blockStyle,
	});

	const commonLayoutControl = (
		<>
			<div className="layout-control-wrapper gdi-categories-layout-control">
				<span className="layout-control-label">
					{__("Layout", "great-day-improvements")}
				</span>
				<ButtonGroup>
					<Button		
						isPrimary={layout === "multi-cat"}		
						onClick={() => setAttributes({ layout: "multi-cat" })}
					>
						<div
							style={{
								backgroundImage: `url(${multiCatLayoutImg})`,
								backgroundSize: "105%",
								backgroundPosition: "center",
							}}
						>
						</div>
					</Button>
					<Button
						isPrimary={layout === "single-cat"}
						onClick={() => setAttributes({ layout: "single-cat" })}
					>
						<div
							style={{
								backgroundImage: `url(${singleCatLayoutImg})`,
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
		<>
			<InspectorControls>
				<div className="great-day-improvements-block-sidebar gdi-categories-block-sidebar">
					<PanelBody
						title={__("Settings", "great-day-improvements")}
						initialOpen={true}
					>
						{commonLayoutControl}
						<SelectControl
							label={__("Select Taxonomy", "great-day-improvements")}
							value={taxonomy}
							options={[
								{ label: "Category", value: "category" },
								{ label: "Topic", value: "topic" },
							]}
							onChange={(value) => setAttributes({ taxonomy: value })}
						/>
					</PanelBody>
				</div>
			</InspectorControls>
			<InspectorControls group="styles">
				<div className="great-day-improvements-block-sidebar">
					<PanelColorGradientSettings
						title={__("Reset Colors", "great-day-improvements")}
						settings={[
							{
								label: __("Background Color", "great-day-improvements"),
								colorValue: bgColor,
								onColorChange: (value) => {
									setAttributes({ bgColor: value });
								},
								enableAlpha: true,
							},
							{
								label: __("Text Color", "great-day-improvements"),
								colorValue: textColor,
								onColorChange: (value) => {
									setAttributes({ textColor: value });
								},
								enableAlpha: true,
							},
							{
								label: __("Border Color", "great-day-improvements"),
								colorValue: borderColor,
								onColorChange: (value) => {
									setAttributes({ borderColor: value });
								},
								enableAlpha: true,
							},
						]}
					>					
					</PanelColorGradientSettings>
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<ServerSideRender
					block="great-day-improvements/gdi-categories"
					attributes={{
						layout,
						taxonomy,
						bgColor,
						textColor,
						borderColor,
					}}
				/>
			</div>
		</>
	)
}
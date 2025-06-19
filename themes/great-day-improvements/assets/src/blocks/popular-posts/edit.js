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
	PanelBody,
	RangeControl,
} from "@wordpress/components";

/**
 * React hook that is used to mark the server side render element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-server-side-render/
 */

import ServerSideRender from "@wordpress/server-side-render";

import clsx from "clsx";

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
		limit,
		heading,
		borderColor,
		headingColor,
		titleColor,
	} = attributes;	

	const classes = clsx(
		className,
		"popular-post-wrapper",
	);

	const blockStyle = {};
	borderColor && ( blockStyle.borderColor = borderColor );

	const blockProps = useBlockProps({
		className: classes,
		style: blockStyle
	});

	const headingStyle = {};
	if (headingColor) {
		headingStyle.color = headingColor;
	}

	return (
		<>
			<InspectorControls>
				<div className="great-day-improvements-block-sidebar">
					<PanelBody
						title={__("Settings", "great-day-improvements")}
						initialOpen={true}
					>
						<RangeControl
							label="Number of Posts"
							value={limit}
							onChange={(newLimit) =>
								setAttributes({ limit: newLimit })
							}
							min={1}
							max={10}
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
								label: __("Top Border Color", "great-day-improvements"),
								colorValue: borderColor,
								onColorChange: (value) => {
									setAttributes({ borderColor: value });
								},
								enableAlpha: true,
							},
							{
								label: __("Heading Color", "great-day-improvements"),
								colorValue: headingColor,
								onColorChange: (value) => {
									setAttributes({ headingColor: value });
								},
								enableAlpha: true,
							},
							{
								label: __("Title Color", "great-day-improvements"),
								colorValue: titleColor,
								onColorChange: (value) => {
									setAttributes({ titleColor: value });
								},
								enableAlpha: true,
							},
						]}
					>					
					</PanelColorGradientSettings>
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<div className="popular-post__heading">
					<RichText
						value={heading}
						tagName="h2"
						placeholder={__("Enter Heading", "great-day-improvements")}
						onChange={(heading) => setAttributes({ heading })}
						style={headingStyle}
					/>
				</div>
				<ServerSideRender
					block="great-day-improvements/popular-posts"
					attributes={{
						limit,
						borderColor,
						headingColor,
						titleColor,
					}}
				/>
			</div>
		</>
	)
}
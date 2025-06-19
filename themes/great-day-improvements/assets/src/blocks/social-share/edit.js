/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the server side render element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-server-side-render/
 */
import ServerSideRender from '@wordpress/server-side-render';

/**
 * React hook that is used to mark the block wrapper element.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-block-editor/
 */
import {InspectorControls,
	__experimentalPanelColorGradientSettings as PanelColorGradientSettings, } from '@wordpress/block-editor';

/**
 * React hook that is used to mark the components element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/components/
 */
import { PanelBody, TextControl } from '@wordpress/components';

import metadata from './block.json';
import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @param root0
 * @param root0.attributes
 * @param root0.setAttributes
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#edit
 * @return {WPElement} Element to render.
 */
export default function Edit({ attributes: {socialbgColor }, setAttributes, className }) {

	const socialbgStyle = {};
	if (socialbgColor) {
		socialbgStyle.backgroundColor = socialbgColor;
	}

	return (
		<>
			<InspectorControls group="styles">
				<div className="great-day-improvements-block-sidebar">
					<PanelColorGradientSettings
						title={__("Reset Colors", "great-day-improvements")}
						settings={[
							{
								label: __("Social Icon Color", "great-day-improvements"),
								colorValue: socialbgColor,
								onColorChange: (value) => {
									setAttributes({ socialbgColor: value });
								},
								enableAlpha: true,
							}
						]}
					></PanelColorGradientSettings>
				</div>
			</InspectorControls>
			<ServerSideRender
				block={metadata.name}
				className={className}
				attributes={{socialbgColor}}
			/>
		</>
	);
}
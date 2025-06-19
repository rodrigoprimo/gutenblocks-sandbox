/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, SelectControl } from '@wordpress/components';
import ServerSideRender from '@wordpress/server-side-render';
import { Component, Fragment } from '@wordpress/element';
import { useSelect } from '@wordpress/data';


/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @param root0
 * @param root0.attributes
 * @param root0.attributes.heading
 * @param root0.setAttributes
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#edit
 * @return {WPElement} Element to render.
 */

export default function Edit({ attributes: { form_id }, setAttributes }) {
	const posts = useSelect(
		( select ) => {
        return select( 'core' ).getEntityRecords(
				'postType',
                'contact-forms',
                {
				'per_page': -1,
				'orderby': 'title',
				'order': 'asc'
				}
			);
		}
	);
	let options = [];

	if ( posts !== null ) {

		options.push( { value: 0, label: 'Select Contact Form' } )
		posts.forEach(
			( page ) => {
            options.push( { value : page.id, label : page.title.rendered } )
			}
		)
	}

	const blockProps              = useBlockProps();
	return (
		< div { ...blockProps } >
			< InspectorControls >
				< PanelBody title = {__( 'Block Settings', 'custom-contact-form' )} >
					< SelectControl
						label     = "Select a form"
						options   = { options }
						value     = {form_id}
						onChange  = { ( value ) =>
							setAttributes( {form_id:value} )
						}
					/>
				</PanelBody>
			</InspectorControls>
			<div>
				< ServerSideRender
					block      = "custom-contact-form/contact-form"
					httpMethod = "GET"
					attributes = {{
						form_id: form_id,
						
						}}
				/>
			</div>
		</div>
	);
}

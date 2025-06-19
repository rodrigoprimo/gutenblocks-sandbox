/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

import clsx from 'clsx';

/**
 * React hook that is used to mark the block wrapper element.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-block-editor/
 */
import { useBlockProps, RichText } from '@wordpress/block-editor';

/**
 * React hook that is used to mark the server side render element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-server-side-render/
 */
import ServerSideRender from '@wordpress/server-side-render';

import metadata from "./block.json";

import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#edit
 *
 * @return {WPElement} Element to render.
 */
export default function Edit({ 	attributes, setAttributes, clientId, className }) {
    const {
		heading
	} = attributes;

    const classes = clsx(
		className,
		'great-day-improvements-search',
	);

    const blockProps = useBlockProps( {
		className: classes,
	} );

    return (
        <div {...blockProps}>
            <div className="container">
                <RichText
                    tagName="h1"
                    placeholder={__('Enter Heading', 'great-day-improvements')}
                    value={heading}
                    onChange={(value) =>
                        setAttributes({ heading: value })
                    }
                    className="section-heading"
                />
                <div className="search-sort-wrapper">
                    <div className="search-form-wrap">
                    <form className='search-form'>
                        <div className="fields-wrap">
                            <div className="field f-category">
                                <select name="category" id="category">
                                    <option value="">Select Category</option>
                                </select>
                            </div>	
                            <div className="field f-search">
                                <input className="search-form-search" type="TEXT" id="category" name="s" placeholder="Search" />	
							</div>
							<button type="submit">Search</button>
                        </div>
                    </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

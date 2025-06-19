/**
 * React hook that is used to mark the block wrapper element.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-block-editor/
 */
import { useBlockProps } from '@wordpress/block-editor';

/**
 * React hook that is used to mark the server side render element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-server-side-render/
 */
import ServerSideRender from '@wordpress/server-side-render';

import { Fragment } from '@wordpress/element';
import clsx from 'clsx';

import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @param {Object}   root0               - The root object.
 * @param {Object}   root0.attributes    - The attributes of the root object.
 * @param {Function} root0.setAttributes - Function to set the attributes.
 * @param {string}   root0.className     - The class name.
 * @param {string}   root0.clientId      - The client ID.
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#edit
 */
export default function Edit({
	attributes,
	setAttributes,
	className,
	clientId,
}) {
	const { blockID } = attributes;

	if (!blockID) {
		setAttributes({ blockID: `block-${clientId}` });
	}

	const classes = clsx(className, 'footer-menu');

	const blockProps = useBlockProps({
		className: classes,
	});

	return (
		<Fragment>
			<div {...blockProps}>
				<ServerSideRender
					block="great-day-improvements/footer-menu"
					attributes={{
						blockID,
					}}
				/>
			</div>
		</Fragment>
	);
}

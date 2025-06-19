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

	const classes = clsx(className, 'mega-menu', 'alignfull', 'has-global-padding', 'site-header__top');

	const blockProps = useBlockProps({
		className: classes,
	});

	jQuery(document).ready(function () {
		jQuery('.megamenu').each(function () {
			let currentBlock = jQuery(this);
			jQuery(currentBlock).find('.megamenu__content').hide();
			jQuery(currentBlock).find('.megamenu__content').first().show();
			jQuery(currentBlock).find('.megamenu__item').first().addClass('active');

			jQuery(currentBlock).find('.megamenu__item span').on('mouseenter', function (e) {
				e.preventDefault();
				jQuery(currentBlock).find('.megamenu__item').removeClass('active');
				jQuery(currentBlock).find('.megamenu__content').hide();

				jQuery(this).parent().addClass('active');
				const target = jQuery(this).attr('data-href').substring(1);
				jQuery('#' + target).show();
			});
		});

		// Get all the li elements of '.menu-links__row'
		jQuery('.menu-links__row .menu-links__text').each(function () {
			// Check if the li contains an anchor tag and its href starts with '#'
			if (jQuery(this).find('a[href^="#"]').length) {
				jQuery(this).append('<span class="has-menu-arrow"></span>');
			}
		});

	});

	return (
		<Fragment>
			<div {...blockProps}>
				<ServerSideRender
					block="great-day-improvements/mega-menu"
					attributes={{
						blockID,
					}}
				/>
			</div>
		</Fragment>
	);
}

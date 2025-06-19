/**
 * Internal dependencies
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-block-editor/
 */
import {
	RichText,
	InnerBlocks,
	useBlockProps
} from '@wordpress/block-editor';

import clsx from 'clsx';

/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#save
 *
 * @return {WPElement} Element to render.
 */
export default function fsqTabNavSave(props) {
	const { attributes, className } = props;
	const {
		blockID,
		tabs,
		bgColor
	} = attributes;

	const classes = clsx(
		className,
		'megamenu'
	);

	const blockProps = useBlockProps.save({
		className: classes,
		id: blockID
	});

	const bgColorStyle = {};
	if (bgColor) {
		bgColorStyle.backgroundColor = bgColor;
	}

	const tabNavUlClasses = clsx(
		'megamenu__items u-reset-list'
	);


	return (
		<div {...blockProps} >
			<div className={`megamenu__head`}>
				<div className="megamenu__wrap">
					<nav className="" role="navigation" aria-label="Secondary Navigation">
						<ul className={tabNavUlClasses} role="menu">
							{attributes.tabs.map((tab, index) => (
								tab.tabTitle && (
									<li key={`megamenu-${index}`} className='megamenu__item' role="menuitem">
										<RichText.Content
											tagName="span"
											value={tab.tabTitle}
											data-href={"#megamenu-" + `${blockID}-${index + 1}`}
											className={`megamenu__link_color`}
										/>
									</li>
								)
							))}
						</ul>
					</nav>
				</div>
			</div>
			<div className="megamenu__body">
				<div className="megamenu__body-container" style={bgColorStyle}> 
					<InnerBlocks.Content />
				</div>
			</div>
		</div>
	);
}
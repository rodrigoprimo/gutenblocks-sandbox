/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-block-editor/#useBlockProps
 */

import { RichText, InnerBlocks, useBlockProps } from '@wordpress/block-editor';

import { WPElement } from '@wordpress/element';

import clsx from 'clsx';

import facebookImg from './facebook.svg';
import linkedinImg from './linkedin.svg';


/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#save
 *
 * @return {WPElement} Element to render.
 */
export default function save(props) {
	const { attributes, className } = props;
	const { showLogo, showSocialIcons, showFacebook, showLinkedIn, showQuoteButton, buttonText, buttonBgColor, buttonTextColor, } = attributes;

	const classes = clsx(
		className,
		'header-bottom',
	);



	const blockProps = useBlockProps.save({
		className: classes,
	});
	return (
		<div {...blockProps}>


			<div className='header-bottom-wrapper'>
				<div className="container">
					<div className='main-col-wrapper'>
						<div className='left-col'>
							{showLogo && (
								<div className="site-logo">
									<InnerBlocks.Content />
								</div>

							)}
						</div>
						<div className='right-col'>
								<div className='header-menu-container'>
									
								</div>	
							{showSocialIcons && (
								<div className="social-icons-wrapper">
									<ul className="social__icons">
											{ showFacebook && (
												<li className="sharing-buttons__icon">
													<img  src={facebookImg} alt="facebook" />
												</li>
											) }
											{ showLinkedIn && (
												<li className="sharing-buttons__icon">
													<img  src={linkedinImg} alt="linkedin" />
												</li>
											) }
									</ul>

								</div>
							)}
							{showQuoteButton && (
								<div className="quote__button-wrapper">
									<RichText.Content
										tagName="p"
										value={buttonText}
										className="btn-main quote-btn"
										style={{
											backgroundColor: buttonBgColor,
											color: buttonTextColor,
										}}
									/>
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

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
import { InspectorControls, PanelColorSettings, __experimentalPanelColorGradientSettings as PanelColorGradientSettings, RichText, useBlockProps, InnerBlocks } from '@wordpress/block-editor';

/**
 * React hook that is used to mark the components element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/components/
 */
import { PanelBody, ToggleControl } from '@wordpress/components';

import { Fragment } from '@wordpress/element';

import './editor.scss';

import clsx from 'clsx';

import facebookImg from './facebook.svg';
import linkedinImg from './linkedin.svg';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#edit
 *
 * @return {WPElement} Element to render.
 */
export default function Edit({ attributes, setAttributes, className }) {

	const { showLogo,showSocialIcons, showFacebook, showLinkedIn, showQuoteButton, buttonText, buttonBgColor, buttonTextColor, } = attributes;

	const classes = clsx(
		className,
		'header-bottom',
	);

	const blockProps = useBlockProps( {
		className: classes,
	} );

	return (
		<Fragment>
			<InspectorControls>
				<div className="great-day-improvements-block-sidebar">
					<PanelBody title={__('Hide/Show Settings', 'great-day-improvements')} initialOpen={true}>
						<ToggleControl
                            label={__('Show Site Logo', 'great-day-improvements')}
                            checked={showLogo}
                            onChange={(value) => setAttributes({ showLogo: value })}
                        />
						<ToggleControl
							label={__('Show Social Icons', 'woodward')}
							checked={showSocialIcons}
							onChange={value => setAttributes({ showSocialIcons : value })}
						/>
						<ToggleControl
							label={__('Facebook', 'woodward')}
							checked={showFacebook}
							onChange={value => setAttributes({ showFacebook : value })}
						/>
						<ToggleControl
							label={__('Linkedin', 'woodward')}
							checked={showLinkedIn}
							onChange={value => setAttributes({ showLinkedIn : value })}
						/>
                        <ToggleControl
                            label={__('Show Schedule Quote Button', 'great-day-improvements')}
                            checked={showQuoteButton}
                            onChange={(value) => setAttributes({ showQuoteButton: value })}
                        />
					</PanelBody>
				</div>
			</InspectorControls>
			<InspectorControls group='styles'>
				<div className="great-day-improvements-block-sidebar">
					<PanelColorGradientSettings
						title={__('Reset Colors', 'great-day-improvements')}
						settings={[
							{
								label: __('Button Background Color', 'great-day-improvements'),
								colorValue: buttonBgColor,
								onColorChange: (color) => setAttributes({ buttonBgColor: color }),
							},
							{
								label: __('Button Text Color', 'great-day-improvements'),
								colorValue: buttonTextColor,
								onColorChange: (color) => setAttributes({ buttonTextColor: color }),
							}
						]}
					></PanelColorGradientSettings>
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<div className='header-bottom-wrapper'>
					<div className="container">
						<div className='main-col-wrapper'>
							<div className='left-col'>
								{showLogo && (
									
										<div className="site-logo">
											<InnerBlocks
												allowedBlocks={[ 'core/site-logo' ]}
												template={[ [ 'core/site-logo' ] ]}
												templateLock="all"
											/>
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
										<RichText
											tagName="p"
											value={buttonText}
											onChange={(value) => setAttributes({ buttonText: value })}
											placeholder={__('Button Text', 'great-day-improvements')}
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
		</Fragment>
	);
}

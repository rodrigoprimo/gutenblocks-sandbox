/**
 * Wordpress Dependencies
 */
import { useBlockProps, RichText, InnerBlocks } from '@wordpress/block-editor';

import { WPElement } from '@wordpress/element';

import clsx from 'clsx';

/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#save
 *
 * @return {WPElement} No element to render.
 */

export default function save({ attributes, className }) {
	const { contactContent, 
		layout,
		showFormHeading,
		showFormSubHeading,
		formHeading,
		formSubHeading,
		descriptionColor,
		formHeadingColor,
		formDescriptionColor,
		contactDetailsTextColor
	 } = attributes;

	const contactBlockClass = clsx(className, 'contact-us-block');

	const flexColumn =
	layout === '2-column'
		? 'two-column'
		: 'single-column';

	const contactBlockCol = `contact-page-columns__wrapper ${flexColumn}`;

	const descriptionStyle = {};
	if (descriptionColor) {
		descriptionStyle.color = descriptionColor;
	}

	const contactDetailStyle = {};
	if (contactDetailsTextColor) {
		contactDetailStyle.color = contactDetailsTextColor;
		
	}

	const formHeadingStyle = {};
	if (formHeadingColor) {
		formHeadingStyle.color = formHeadingColor;
	}

	const formDesctyle = {};
	if (formDescriptionColor) {
		formDesctyle.color = formDescriptionColor;
	}

	const blockProps = useBlockProps.save({
		className: contactBlockClass,
	});

	return (
		<div {...blockProps}>
			<div className='container'>
				<div className={contactBlockCol}>
					<div className="contact-page-info">
						{contactContent.map((contact, index) => {
							if (index > 1) {
								return null;
							}
							return (
								<div
									className="contact-page-text"
								>
									<div className="contact-featured-main-wrap">
										{contact.showDescription && (
											<RichText.Content
												tagName="p"
												className="contact-desc"
												value={contact.description}
												style={descriptionStyle}
											/>
										)}
										{contact.showContact && (
											<RichText.Content
												tagName="p"
												className="contact-number"
												value={contact.contact}
												style={contactDetailStyle}
											/>
										)}
										{contact.showLocation && (
											<RichText.Content
												tagName="p"
												className="contact-location"
												value={contact.location}
												style={contactDetailStyle}
											/>
										)}
									</div>
									{contact.showImage && contact.imageURL && (
										<div className="contact-featured-image">
											<img
												width={contact.imageWidth}
												height={contact.imageHeight}
												src={contact.imageURL}
												alt={contact.imageAlt}
											/>
										</div>
									)}
									
								</div>
							);
						})}
					</div>
					<div className="contact-us-form">
						{showFormHeading && (
							<RichText.Content
								tagName="h2"
								className="form-section-heading"
								value={formHeading}
								style={formHeadingStyle}
							/>
						)}
						{showFormSubHeading && (
							<RichText.Content
								tagName="p"
								className="form-sub-heading"
								value={formSubHeading}
								style={formDesctyle}
							/>
						)}
						<InnerBlocks.Content />
					</div>
				</div>
			</div>
		</div>
	);
}
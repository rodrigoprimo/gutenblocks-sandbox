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
import { useBlockProps, InspectorControls, RichText } from '@wordpress/block-editor';

import { PanelBody, RangeControl, TextControl } from '@wordpress/components';

import './editor.scss';

import { Icon, starEmpty, starFilled } from '@wordpress/icons';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#edit
 *
 * @return {WPElement} Element to render.
 */
export default function Edit( { attributes,
	setAttributes } ) {
		const {
			skills_label, 
			skills, 
			skills_balance, 
			description, 
			cost_label, 
			cost, 
			estimated_time_label, 
			estimated_time
		} = attributes;

	const skills_level = [ 'Easy', 'Easy to Moderate', 'Moderate', 'Moderate to Hard', 'Hard' ];

	const blockProps = useBlockProps();

	return (
		<div { ...blockProps }>
			<InspectorControls>
				<PanelBody title={ __( 'Settings', 'great-day-improvements' ) }>
					<RangeControl
						label={ __( 'Skill ( 1-5 )', 'great-day-improvements' ) }
						value={ skills }
						onChange={ ( value ) => {
							setAttributes( { skills: value } )
							setAttributes( { skills_balance: (5 - value) } )
						}}
						min={ 1 }
						max={ 5 }
					/>
					<div className="components-base-control">
						<div className="skills-detail">
							<div className="skills-label"><strong>{ __( 'Skill', 'great-day-improvements' ) }:</strong> { skills_level[skills-1] }</div>
							<div className="skills-rating">
								{[...Array(skills)].map((element, index) => ( 
									<Icon icon={ starFilled } />
								))}
								{[...Array(skills_balance)].map((element, index) => ( 
									<Icon icon={ starEmpty } />
								))}
							</div>
						</div>
					</div>
					<TextControl
						label={ __( 'Description', 'great-day-improvements' ) }
						value={ description }
						onChange={ ( value ) =>
							setAttributes( { description: value } )
						}
					/>
					<TextControl
						label={ __( 'Cost', 'great-day-improvements' ) }
						value={ cost }
						onChange={ ( value ) =>
							setAttributes( { cost: value } )
						}
					/>
					<TextControl
						label={ __( 'Estimated Time', 'great-day-improvements' ) }
						value={ estimated_time }
						onChange={ ( value ) =>
							setAttributes( { estimated_time: value } )
						}
					/>
				</PanelBody>
            </InspectorControls>
			<div class="gdi-guide-table-details">
				<h2 class="sr-only">{ __( 'Guide Table details', 'great-day-improvements' ) }</h2>
				<div class="gdi-guide-table-details__primary">
					<RichText
						className="gdi-guide-table-details__title"
						value={skills_label}
						onChange={(value) => {
							setAttributes({
								skills_label: value,
							});
						}}
						tagName="h3"
						placeholder={ __( 'Skill', 'great-day-improvements' ) }
					/>
					<div class="gdi-guide-table-details__content">
						<div class="gdi-guide-table-details__skill-wrapper">
							{[...Array(skills)].map((element, index) => ( 
								<span class="gdi-guide-table-details__skill rated"></span>
							))}
							{[...Array(skills_balance)].map((element, index) => ( 
								<span class="gdi-guide-table-details__skill unrated"></span>
							))}
						</div>
						<span class="sr-only">
							<span class="gdi-guide-table-details__skill-number">{ skills }</span> { __( 'out of', 'great-day-improvements' ) } <span class="gdi-guide-table-details__skill-max">5</span>
						</span>
						<span class="gdi-guide-table-details__skill-level">{ skills_level[skills-1] }</span>
						<span class="gdi-guide-table-details__skill-description">{ description }</span>
					</div>
				</div>
				<div class="gdi-guide-table-details__secondary">
					<RichText
						className="gdi-guide-table-details__title"
						value={cost_label}
						onChange={(value) => {
							setAttributes({
								cost_label: value,
							});
						}}
						tagName="h3"
						placeholder={ __( 'Cost', 'great-day-improvements' ) }
					/>
					<div class="gdi-guide-table-details__content">
						<span class="gdi-guide-table-details__estimated-cost">{ cost }</span>
					</div>
				</div>
				<div class="gdi-guide-table-details__secondary">
					<RichText
						className="gdi-guide-table-details__title"
						value={estimated_time_label}
						onChange={(value) => {
							setAttributes({
								estimated_time_label: value,
							});
						}}
						tagName="h3"
						placeholder={ __( 'Estimated Time', 'great-day-improvements' ) }
					/>
					<div class="gdi-guide-table-details__content">
						<span class="gdi-guide-table-details__estimated-time">{ estimated_time }</span>
					</div>
				</div>
			</div>
		</div>
	);
}

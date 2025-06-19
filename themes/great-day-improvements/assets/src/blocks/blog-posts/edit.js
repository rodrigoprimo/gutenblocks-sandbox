/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-i18n/
 */
import { __ } from "@wordpress/i18n";

/**
 * React hook that is used to mark the block wrapper element.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-block-editor/
 */
import {
	RichText,
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
	PanelColorSettings,
	__experimentalPanelColorGradientSettings as PanelColorGradientSettings,
	useBlockProps,
} from "@wordpress/block-editor";

/**
 * React hook that is used to mark the components element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/components/
 */
import {
	Button,
	Tooltip,
	PanelBody,
	ToggleControl,
	RangeControl,
	Placeholder,
	RadioControl,
	SelectControl,
	ButtonGroup,
	TextControl,
	ComboboxControl,
} from "@wordpress/components";
  
import { useEffect, useState } from "@wordpress/element";

/**
 * React hook that is used to mark the server side render element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-server-side-render/
 */

import ServerSideRender from "@wordpress/server-side-render";
import apiFetch from '@wordpress/api-fetch';

import clsx from "clsx";

import singleBlogLayoutImg from "../../images/block-layouts/blog-posts/single-blog-layout.png";
import multiBlogLayoutImg from "../../images/block-layouts/blog-posts/multi-blog-layout.png";

/**	
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @param  root0
 * @param  root0.attributes
 * @param  root0.attributes.heading
 * @param  root0.setAttributes
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#edit
 * @return {WPElement} Element to render.
 */
export default function Edit({
  attributes,
  setAttributes,
  clientId,
  className,
}) {

	const {
		layout,		
		orderBy,
		postLimit,
		service,
		brand,
		location,
		category,
		selectedPost,
		isRelatedPost,
		excludePosts,
		heading,
		bgColor,
		headingColor,
		titleColor,
		descColor,
		showHeading,
		htmlAnchor
	} = attributes;

	const [serviceOption, setServiceOption] = useState([]);
	const [brandOption, setBrandOption] = useState([]);
	const [locationOption, setLocationOption] = useState([]);
	const [categoryOption, setCategoryOption] = useState([]);
	const [postOption, setPostOption] = useState([]);

	const getFilterOptions = async (itemType, selectedItem, searchTerm ) => {
		let query = `/wp/v2/${itemType}?per_page=99`;
		if ( searchTerm ) {
			query += `&search=${searchTerm}`;
		}
		query += 'brands' === itemType || 'posts' === itemType ? `&_fields=id,title` : `&_fields=id,name`;
		const response = await apiFetch({ path: query });
		let options = [];
		if ( 'brands' === itemType || 'posts' === itemType ) {
			options = response.map(post => ({ value: post.id, label: post.title.rendered }));
		} else {
			options = response.map(term => ({ value: term.id, label: term.name }));
		}
		
		if ( selectedItem && selectedItem.value && ! options.find( opt => opt.value == selectedItem.value ) ) {
			options.push({ value: selectedItem.value, label: selectedItem.label });
		}
		if ( 'service-type' === itemType ) {
			setServiceOption(options);
		} else if ( 'brands' === itemType ) {
			setBrandOption(options);
		} else if ( 'locations' === itemType ) {
			setLocationOption(options);
		} else if ( 'categories' === itemType ) {
			setCategoryOption(options);
		} else if ( 'posts' === itemType ) {
			setPostOption(options);
		}
	};

	useEffect(() => {
		getFilterOptions( 'service-type', service, '' );
		getFilterOptions( 'brands', brand, '' );
		getFilterOptions( 'locations', location, '' );
		getFilterOptions( 'categories', category, '' );
		if ( 'single-post' === layout ) {
			getFilterOptions( 'posts', selectedPost, '' );
		}
	}, []);

	const classes = clsx(
		className,
		"blog-post-wrapper",
		bgColor && "has_bg_color",
		layout && "wrapper-" + layout
	);

	const blockStyle = {};
	if (bgColor) {
	  blockStyle.backgroundColor = bgColor;
	}

	const blockProps = useBlockProps({
		className: classes,
		style: blockStyle,
	});

	const headingStyle = {};
	if (headingColor) {
		headingStyle.color = headingColor;
	}

	const commonLayoutControl = (
		<>
			<div className="layout-control-wrapper blog-posts-layout-control">
				<span className="layout-control-label">
					{__("Layout", "great-day-improvements")}
				</span>
				<ButtonGroup>
					<Button		
						isPrimary={layout === "multi-post"}		
						onClick={() => setAttributes({ layout: "multi-post" })}
					>
						<div
							style={{
								backgroundImage: `url(${multiBlogLayoutImg})`,
								backgroundSize: "105%",
								backgroundPosition: "center",
							}}
						>
						</div>
					</Button>
					<Button
						isPrimary={layout === "single-post"}
						onClick={() => {
							if ( postOption.length < 1 ) {
								getFilterOptions('posts', selectedPost, '' );
							}
							setAttributes({ layout: "single-post" })
						}}
					>
						<div
							style={{
								backgroundImage: `url(${singleBlogLayoutImg})`,
								backgroundSize: "105%",
								backgroundPosition: "center",
							}}
						>
						</div>
					</Button>
				</ButtonGroup>
			</div>
		</>
	);

	if ( ! layout ) {
		return (
			<Placeholder
				label={__("Select a Layout Type","great-day-improvements")}
			>
				{commonLayoutControl}
			</Placeholder>
		);
	}

	return (
		<>
			<InspectorControls>
				<div className="great-day-improvements-block-sidebar blog-posts-block-sidebar">
					<PanelBody
						title={__("Settings", "great-day-improvements")}
						initialOpen={true}
					>
						{commonLayoutControl}
						<ComboboxControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							label="Service"
							value={ service.value }
							onChange={ (s) => {
								const serviceLabel = null !== s ? serviceOption.find( opt => opt.value === s).label : s;
								setAttributes({ service: { "value" : s, "label": serviceLabel } });
							} }
							options={ serviceOption }
							onFilterValueChange={ ( inputValue ) => {
								if ( inputValue.length > 2 ) {
									getFilterOptions('service-type', service, inputValue );
								} else if ( null === inputValue || '' === inputValue ) {
									getFilterOptions('service-type', service, '' );
								}
							}}
						/>
						<ComboboxControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							label="Brand"
							value={ brand.value }
							onChange={ (s) => {
								const brandLabel = null !== s ? brandOption.find( opt => opt.value === s).label : s;
								setAttributes({ brand: { "value" : s, "label": brandLabel } });
							} }
							options={ brandOption }
							onFilterValueChange={ ( inputValue ) => {
								if ( inputValue.length > 2 ) {
									getFilterOptions('brands', brand, inputValue );
								} else if ( null === inputValue || '' === inputValue ) {
									getFilterOptions('brands', brand, '' );
								}
							}}
						/>
						<ComboboxControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							label="Location"
							value={ location.value }
							onChange={ (s) => {
								const locationLabel = null !== s ? locationOption.find( opt => opt.value === s).label : s;
								setAttributes({ location: { "value" : s, "label": locationLabel } });
							} }
							options={ locationOption }
							onFilterValueChange={ ( inputValue ) => {
								if ( inputValue.length > 2 ) {
									getFilterOptions('locations', location, inputValue );
								} else if ( null === inputValue || '' === inputValue ) {
									getFilterOptions('locations', location, '' );
								}
							}}
						/>
						<ComboboxControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							label="Category"
							value={ category.value }
							onChange={ (s) => {
								const categoryLabel = null !== s ? categoryOption.find( opt => opt.value === s).label : s;
								setAttributes({ category: { "value" : s, "label": categoryLabel } });
							} }
							options={ categoryOption }
							onFilterValueChange={ ( inputValue ) => {
								if ( inputValue.length > 2 ) {
									getFilterOptions('categories', category, inputValue );
								} else if ( null === inputValue || '' === inputValue ) {
									getFilterOptions('categories', category, '' );
								}
							}}
						/>
						{ "single-post" === layout && (
							<ComboboxControl
								__next40pxDefaultSize
								__nextHasNoMarginBottom
								label="Select Post"
								value={ selectedPost.value }
								onChange={ (s) => {
									const postLabel = null !== s ? postOption.find( opt => opt.value === s).label : s;
									setAttributes({ selectedPost: { "value" : s, "label": postLabel } });
								} }
								options={ postOption }
								onFilterValueChange={ ( inputValue ) => {
									if ( inputValue.length > 2 ) {
										getFilterOptions('posts', selectedPost, inputValue );
									} else if ( null === inputValue || '' === inputValue ) {
										getFilterOptions('categories', selectedPost, '' );
									}
								}}
							/>
						)}
						{"multi-post" === layout && (
							<>
								<RangeControl
									label="Number of Posts"
									value={postLimit}
									onChange={(newLimit) =>
										setAttributes({ postLimit: newLimit })
									}
									min={1}
									max={24}
								/>
								<SelectControl
									label={__("Order By", "great-day-improvements")}
									value={orderBy}
									options={[
										{
											label: __("Newest to Oldest", "great-day-improvements"),
											value: "date_desc",
										},
										{
											label: __("Oldest to Newest", "great-day-improvements"),
											value: "date_asc",
										},
										{
											label: __("A to Z", "great-day-improvements"),
											value: "title_asc",
										},
										{
											label: __("Z to A", "great-day-improvements"),
											value: "title_desc",
										},
									]}
									onChange={(value) => {
										setAttributes({ orderBy: value });
									}}
								/>
								<ToggleControl
									label={__("Fetch only related posts", "great-day-improvements")}
									checked={isRelatedPost}
									help={__("By enabling this setting, the current post's category will be identified, and related blogs will be fetched based on that category.", "great-day-improvements")}
									onChange={() => setAttributes({ isRelatedPost: !isRelatedPost })}
								/>
								<TextControl
									label={__("Exclude Post IDs", "great-day-improvements")}
									type="string"
									help={__("Comma separated post IDs to exclude", "great-day-improvements")}
									value={excludePosts}
									onChange={(value) => setAttributes({ excludePosts: value })}
								/>
							</>
						)}
					</PanelBody>
					{ "multi-post" === layout && (
						<PanelBody
							title={__("Hide/Show Settings", "great-day-improvements")}
							initialOpen={false}
						>
							<ToggleControl
								label={__("Show Heading", "great-day-improvements")}
								checked={showHeading}
								onChange={() => setAttributes({ showHeading: !showHeading })}
							/>
						</PanelBody>
					)}
					<PanelBody
						title={__("Anchor Settings", "great-day-improvements")}
						initialOpen={false}
					>
						<TextControl
							label={__("HTML anchor", "great-day-improvements")}
							type="string"
							value={htmlAnchor}
							onChange={(value) => setAttributes({ htmlAnchor: value })}
						/>
						<p
							className="components-base-control__help"
							style={{ fontStyle: "normal" }}
						>
							{__(
								"Enter a word or two — without spaces — to make a unique web address just for this block, called an “anchor”. Then, you'll be able to link directly to this section of your page. ",
								"great-day-improvements"
							)}
							<a
								href="https://wordpress.org/documentation/article/page-jumps/"
								target="_blank"
								rel="noopener noreferrer"
							>
								{__("Learn more about anchors", "great-day-improvements")}
							</a>
						</p>
					</PanelBody>
				</div>
			</InspectorControls>
			<InspectorControls group="styles">
				<div className="great-day-improvements-block-sidebar">
					<PanelColorGradientSettings
						title={__("Reset Colors", "great-day-improvements")}
						settings={[
							{
								label: __("Section Background Color", "great-day-improvements"),
								colorValue: bgColor,
								onColorChange: (value) => {
									setAttributes({ bgColor: value });
								},
								enableAlpha: true,
							},
							{
								label: __("Section Heading Color", "great-day-improvements"),
								colorValue: headingColor,
								onColorChange: (value) => {
									setAttributes({ headingColor: value });
								},
								enableAlpha: true,
							},
							{
								label: __("Title Color", "great-day-improvements"),
								colorValue: titleColor,
								onColorChange: (value) => {
									setAttributes({ titleColor: value });
								},
								enableAlpha: true,
							},
							{
								label: __("Description Color", "great-day-improvements"),
								colorValue: descColor,
								onColorChange: (value) => {
									setAttributes({ descColor: value });
								},
								enableAlpha: true,
							},
						]}
					>					
					</PanelColorGradientSettings>
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<div className="container">
					{ ( showHeading && 'multi-post' === layout ) && (
						<div className="post-list__detail-heading">
							<RichText
								value={heading}
								tagName="h2"
								placeholder={__("Enter Heading", "great-day-improvements")}
								onChange={(heading) => setAttributes({ heading })}
								style={headingStyle}
							/>
						</div>
					)}
					<ServerSideRender
						block="great-day-improvements/blog-posts"
						attributes={{
							layout,
							orderBy,
							postLimit,
							service,
							brand,
							location,
							category,
							selectedPost,
							isRelatedPost,
							bgColor,
							titleColor,
							descColor,
							showHeading,
							htmlAnchor
						}}
					/>
				</div>
			</div>
		</>
	)
}
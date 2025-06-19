import { __ } from "@wordpress/i18n";
import ServerSideRender from "@wordpress/server-side-render";
import { useBlockProps, InspectorControls, RichText, __experimentalPanelColorGradientSettings as PanelColorGradientSettings } from "@wordpress/block-editor";
import { PanelBody, RangeControl, ToggleControl, Tooltip, SelectControl, BaseControl, Button, ComboboxControl } from "@wordpress/components";
import { WPElement, Fragment, useRef, useEffect, useState } from "@wordpress/element";
import apiFetch from '@wordpress/api-fetch';
import clsx from "clsx";
import "./editor.scss";
import metadata from "./block.json";

// Import css files
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import testimonialLayout1 from '../../images/block-layouts/testimonial-layout1.png';
import testimonialLayout2 from '../../images/block-layouts/testimonial-layout2.png';

export default function Edit({
  attributes,
  setAttributes,
  clientId,
  className,
}) {
  const {
    blockID,
    autoPlay,
    arrows,
    dots,
    heading,
    headingColor,
    descriptionColor,
    boxBgColor,
    subheadingColor,
    authorColor,
    authorDescriptionColor,
    viewReviewLinkColor,
    slideToShow,
    reviewsPerPage,
    sourceType,
    ratingRange,
    layout,
    service,
		brand,
		location,
    iconColor,
    linkIconColor
  } = attributes;

  const [serviceOption, setServiceOption] = useState([]);
	const [brandOption, setBrandOption] = useState([]);
	const [locationOption, setLocationOption] = useState([]);

  const sliderRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);

  const classes = clsx(
    className,
    "testimonial-grid-wrapper",
    boxBgColor && "has_bg_color",
    layout
  );

  const headingStyle = {};
  headingColor && (headingStyle.color = headingColor);

  const subheadingStyle = {};
  subheadingColor && (subheadingStyle.color = subheadingColor);

  const blockStyle = {
    "--testimonials-slider-icons-color": iconColor || "var(--wp--preset--color--black)",
    "--testimonials-slider-link-icons-color": linkIconColor || "var(--wp--preset--color--orange)"
  };
  if (boxBgColor) {
		blockStyle.backgroundColor = boxBgColor;
	}

  const authorStyle = {};
  authorColor && (authorStyle.color = authorColor);

  const descriptionStyle = {};
  descriptionColor && (descriptionStyle.color = descriptionColor);

  const authordescriptionStyle = {};
  authorDescriptionColor &&
    (authordescriptionStyle.color = authorDescriptionColor);

  const viewReviewLinkStyle = {};
  viewReviewLinkColor && (viewReviewLinkStyle.color = viewReviewLinkColor);

  const layoutOptions = [
    { label: 'Layout 1', value: 'layout-1', image: testimonialLayout1 },
    { label: 'Layout 2', value: 'layout-2', image: testimonialLayout2 },
  ];

  const handleLayoutChange = (selectedLayout) => {
    setAttributes({layout: selectedLayout});
  };

  // Destructure the ratingRange array
  const [ratingFrom, ratingTo] = ratingRange;

  const blockProps = useBlockProps({
    className: classes,
    style: blockStyle,
  });

  useEffect(() => {
    const initSlick = () => {
      if (
        typeof jQuery !== "undefined" &&
        layout === "layout-1" &&
        jQuery(".testimonials-slide-section").length
      ) {
        const $slider = jQuery(".testimonials-slide-section");
  
        // Remove existing Slick instance, if any
        if ($slider.hasClass("slick-initialized")) {
          $slider.slick("unslick");
        }
  
        // Initialize Slick
        $slider.slick({
          slidesToShow: slideToShow,
          dots: dots,
          arrows: arrows,
          autoplay: autoPlay,
          infinite: false,
          slidesToScroll: slideToShow,
        });
  
        // Ensure loading is marked as complete
        setIsLoading(false);
      } else {
        // If Slick can't be initialized, ensure loading state is false
        setIsLoading(false);
      }
    };
  
    initSlick();
  
    // Cleanup function
    return () => {
      if (typeof jQuery !== "undefined") {
        const $slider = jQuery(".testimonials-slide-section");
        if ($slider.hasClass("slick-initialized")) {
          $slider.slick("unslick");
        }
      }
    };
  }, [sourceType, ratingFrom, ratingTo, reviewsPerPage, autoPlay, arrows, dots, slideToShow, layout, service, location, brand, iconColor]);
  
  const getFilterOptions = async (itemType, selectedItem, searchTerm ) => {
		let query = `/wp/v2/${itemType}?per_page=99`;
		if ( searchTerm ) {
			query += `&search=${searchTerm}`;
		}
		query += 'brands' === itemType ? `&_fields=id,title` : `&_fields=id,name`;
		const response = await apiFetch({ path: query });
		let options = [];
		if ( 'brands' === itemType ) {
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
		}
	};

	useEffect(() => {
		getFilterOptions( 'service-type', service, '' );
		getFilterOptions( 'brands', brand, '' );
		getFilterOptions( 'locations', location, '' );
	}, []);

  return (
    <Fragment>
      <InspectorControls>
        <div className="great-day-improvements-block-sidebar">
        <PanelBody title={__('Settings', 'great-day-improvements')} initialOpen={true}>
                        <BaseControl
                            label={__('Select Layout', 'great-day-improvements')}
                            id="layout-selector"
                        >
                            <div className="layout-selector">
                                {layoutOptions.map(option => (
                                    <Button
                                        key={option.value}
                                        className={`layout-option ${layout === option.value ? 'selected' : ''}`}
                                        onClick={() => handleLayoutChange(option.value)}
                                    >
                                        <img
                                            src={option.image}
                                            alt={option.label}
                                        />
                                        <span>{option.label}</span>
                                    </Button>
                                ))}
                            </div>
                        </BaseControl>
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
                    </PanelBody>
          <PanelBody
            title={__("Review Source Settings", "great-day-improvements")}
            initialOpen={true}
          >
            <SelectControl
              label={__("Select Review Source", "great-day-improvements")}
              value={sourceType}
              options={[
                {
                  label: __("All Reviews", "great-day-improvements"),
                  value: "allReviews",
                },
                {
                  label: __("GuildQuality Reviews", "great-day-improvements"),
                  value: "guildQuality",
                },
                {
                  label: __("Internal Reviews", "great-day-improvements"),
                  value: "internalReview",
                },
              ]}
              onChange={(value) => setAttributes({ sourceType: value })}
            />
            <RangeControl
              label={__("Rating From", "great-day-improvements")}
              value={ratingFrom}
              onChange={(value) => {
                if (value <= ratingTo) {
                  // Ensure "From" is not greater than "To"
                  setAttributes({ ratingRange: [value, ratingTo] });
                } else {
                  setAttributes({ ratingRange: [ratingTo, ratingTo] }); // Adjust "From" to match "To"
                }
              }}
              min={4}
              max={5}
              step={0.5}
            />

            <RangeControl
              label={__("Rating To", "great-day-improvements")}
              value={ratingTo}
              onChange={(value) => {
                if (value >= ratingFrom) {
                  // Ensure "To" is not smaller than "From"
                  setAttributes({ ratingRange: [ratingFrom, value] });
                } else {
                  setAttributes({ ratingRange: [ratingFrom, ratingFrom] }); // Adjust "To" to match "From"
                }
              }}
              min={4}
              max={5}
              step={0.5}
            />
            <RangeControl
              label={__("Reviews Per Page", "great-day-improvements")}
              value={reviewsPerPage} // Change this to use the new attribute
              onChange={(reviewsPerPage) => setAttributes({ reviewsPerPage })}
              min={1}
              max={50}
            />
          </PanelBody>
          {layout === "layout-1" && (
          <PanelBody
            title={__("Slider Settings", "great-day-improvements")}
            initialOpen={true}
          >
            <ToggleControl
              label={__("Autoplay", "great-day-improvements")}
              checked={autoPlay}
              onChange={(value) => setAttributes({ autoPlay: value })}
            />
            <ToggleControl
              label={__("Arrows Visibility", "great-day-improvements")}
              checked={arrows}
              onChange={(value) => setAttributes({ arrows: value })}
            />
            <ToggleControl
              label={__("Dots Visibility", "great-day-improvements")}
              checked={dots}
              onChange={(value) => setAttributes({ dots: value })}
            />
            <RangeControl
              label={__("Slide To Show", "great-day-improvements")}
              value={slideToShow}
              onChange={(slideToShow) => setAttributes({ slideToShow })}
              min={2}
              max={4}
            />
          </PanelBody>
          )}
        </div>
      </InspectorControls>
      <InspectorControls group="styles">
        <div className="great-day-improvements-block-sidebar">
          <PanelColorGradientSettings
            title={__("Reset Colors", "great-day-improvements")}
            settings={[
              {
                label: __("Heading Color", "great-day-improvements"),
                colorValue: headingColor,
                onColorChange: (value) => {
                  setAttributes({ headingColor: value });
                },
              },
              {
                label: __("Description Color", "great-day-improvements"),
                colorValue: descriptionColor,
                onColorChange: (value) => {
                  setAttributes({ descriptionColor: value });
                },
              },
              {
                label: __("Author Color", "great-day-improvements"),
                colorValue: authorColor,
                onColorChange: (value) => {
                  setAttributes({ authorColor: value });
                },
              },
              {
                label: __("Section Background Color", "great-day-improvements"),
                colorValue: boxBgColor,
                onColorChange: (value) => {
                  setAttributes({ boxBgColor: value });
                },
                enableAlpha: true,
              },
              {
                label: __("Author Description Color", "great-day-improvements"),
                colorValue: authorDescriptionColor,
                onColorChange: (value) => {
                  setAttributes({ authorDescriptionColor: value });
                },
              },
              {
                label: __("View Review Link Color", "great-day-improvements"),
                colorValue: viewReviewLinkColor,
                onColorChange: (value) => {
                  setAttributes({ viewReviewLinkColor: value });
                },
              },
              {
                label: __("Slider Arrows and Dots Color", "great-day-improvements"),
                colorValue: iconColor,
                onColorChange: (value) => {
                  setAttributes({ iconColor: value });
                },
              },
              {
                label: __("Link Icon Color", "great-day-improvements"),
                colorValue: linkIconColor,
                onColorChange: (value) => {
                  setAttributes({ linkIconColor: value });
                },
              },
            ]}
          ></PanelColorGradientSettings>
        </div>
      </InspectorControls>
      <div {...blockProps}>
        <div className="container">
          <div className="testimonials-slider-header">
            <RichText
              tagName="h2"
              value={heading}
              onChange={(value) => setAttributes({ heading: value })}
              style={{ color: headingColor }}
              placeholder={__("Enter heading...", "great-day-improvements")}
            />
          </div>
        </div>
        <div ref={sliderRef}>
          {isLoading ? (
            <div className="review-editor-loader">
              <span>{__("Loading...", "great-day-improvements")}</span>
            </div>
          )  : (
            <ServerSideRender
              block={metadata.name}
              attributes={{
                autoPlay,
                arrows,
                dots,
                heading,
                headingColor,
                descriptionColor,
                boxBgColor,
                subheadingColor,
                authorColor,
                authorDescriptionColor,
                viewReviewLinkColor,
                slideToShow,
                sourceType,
                ratingRange,
                reviewsPerPage,
                layout,
                service,
                brand,
                location,
                iconColor,
                linkIconColor,
              }}
            />
          )}
        </div>
      </div>
    </Fragment>
  );
}

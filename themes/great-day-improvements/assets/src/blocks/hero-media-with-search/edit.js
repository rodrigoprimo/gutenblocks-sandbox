/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/anchor-has-content */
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
  useBlockProps,
  PanelColorSettings,
} from "@wordpress/block-editor";

/**
 * React hook that is used to mark the components element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/components/
 */
import {
  PanelBody,
  Button,
  Tooltip,
  ToggleControl
} from "@wordpress/components";

/**
 * React hook that is used to mark the packages element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-element/
 */
import { WPElement, useEffect, Fragment } from "@wordpress/element";

import clsx from "clsx";
import "./editor.scss";

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @param {Object}   root0               - The root object.
 * @param {Object}   root0.attributes    - The attributes of the root object.
 * @param {Function} root0.setAttributes - Function to set the attributes.
 * @param {string}   root0.clientId      - The client ID.
 * @param {string}   root0.className     - The class name.
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#edit
 *
 * @return {WPElement} Element to render.
 */
export default function Edit({
  attributes,
  setAttributes,
  clientId,
  className,
}) {
  const {
    blockID,
    sectionTitle,
    sectionDesc,
    showTitle,
    showDesc,
    showSearchField,
    imageID,
    imageURL,
    imageAlt,
    imageWidth,
    imageHeight,
    headingColor,
    descColor,
    bgColor,
  } = attributes;
  setAttributes({ blockID: `block-${clientId}` });

  useEffect(() => {}, []);

  const classes = clsx(
    className,
    "hero-media-with-search",
    showSearchField && "show-search-fields"
  );

  const headingStyle = {};
  if (headingColor) {
    headingStyle.color = headingColor;
  }

  const descStyle = {};
  if (descColor) {
    descStyle.color = descColor;
  }

  const boxBgStyle = {};
  if (bgColor) {
    boxBgStyle.backgroundColor = bgColor;
  }

  const blockProps = useBlockProps({
    className: classes
  });

  return (
    <Fragment>
      <InspectorControls>
        <div className="great-day-improvements-block-sidebar">
          <PanelBody
            title={__("Hide/show Settings", "great-day-improvements")}
            initialOpen={false}
          >
            <ToggleControl
              label={__("Show Heading", "great-day-improvements")}
              checked={showTitle}
              onChange={(value) => setAttributes({ showTitle: value })}
            />
            <ToggleControl
              label={__("Show Description", "great-day-improvements")}
              checked={showDesc}
              onChange={(value) => setAttributes({ showDesc: value })}
            />

            <ToggleControl
              label={__("Show Search Field", "great-day-improvements")}
              checked={showSearchField}
              onChange={(value) => setAttributes({ showSearchField: value })}
            />
          </PanelBody>
        </div>
      </InspectorControls>
      <InspectorControls group="styles">
        <div className="great-day-improvements-block-sidebar">
          <PanelColorSettings
            title={__("Color Settings", "great-day-improvements")}
            colorSettings={[
              {
                value: bgColor,
                onChange: (value) => {
                  setAttributes({ bgColor: value });
                },
                label: __("Box Background Color", "great-day-improvements"),
              },
              {
                value: headingColor,
                onChange: (value) => {
                  setAttributes({ headingColor: value });
                },
                label: __("Heading Color", "great-day-improvements"),
              },
              {
                value: descColor,
                onChange: (color) => setAttributes({ descColor: color }),
                label: __("Description Color", "great-day-improvements"),
              },
            ]}
            initialOpen={true}
          />
        </div>
      </InspectorControls>
      <div {...blockProps}>
        <div className="container">
          <div className="hero-media-with-search-wrapper" style={boxBgStyle}>
            <div className="left-part" style={boxBgStyle}>
              {showTitle && (
                <RichText
                  tagName="h1"
                  placeholder={__("Enter Heading", "great-day-improvements")}
                  value={sectionTitle}
                  onChange={(value) => setAttributes({ sectionTitle: value })}
                  className="section-heading"
                  style={headingStyle}
                />
              )}
              {showDesc && (
                <RichText
                  tagName="p"
                  placeholder={__(
                    "Enter Description",
                    "great-day-improvements"
                  )}
                  value={sectionDesc}
                  onChange={(value) => setAttributes({ sectionDesc: value })}
                  className="section-desc"
                  style={descStyle}
                />
              )}
              {showSearchField && (
                <div className="search-form-wrap">
                  {showSearchField && (
                    <form className="search-form-form">
                      <div className="fields-wrap">
                        <div className="field f-category">
                          <select name="category" id="category">
                            <option value="">
                              {__("Select Category", "great-day-improvements")}
                            </option>
                            <option value="Windows">Windows</option>
                            <option value="Doors">Doors</option>
                            <option value="Gutters">Gutters</option>
                            <option value="Siding">Siding</option>
                            <option value="Roofing">Roofing</option>
                            <option value="Additions">Additions</option>
                            <option value="Enclosures">Enclosures</option>
                            <option value="Bath">Bath</option>
                            <option value="Kitchen">Kitchen</option>
                          </select>
                        </div>
                        <div className="field f-search">
                          <input
                            type="text"
                            name="search"
                            className="search-form-search"
                            placeholder={__("Search", "great-day-improvements")}
                            value=""
                            required
                          />
                        </div>
                        <button type="submit">
                          {__("Search", "great-day-improvements")}
                        </button>
                        <input
                          type="hidden"
                          name="action"
                          value="gdi_search_form_details"
                        />
                        <div className="search-form-error-message"></div>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>
            <div class="right-part great-day-improvements-block-control image-preview image-controle-visible-hover">
              {imageURL ? (
                <>
                  <div className="image-controls icon-center-fixed">
                    <MediaUploadCheck>
                      <MediaUpload
                        onSelect={(item) => {
                          setAttributes({
                            imageID: item.id,
                            imageURL: item.url,
                            imageAlt: item.alt,
                            imageWidth: item.width,
                            imageHeight: item.height,
                          });
                        }}
                        allowedTypes={["image"]}
                        value={imageID}
                        render={({ open }) => {
                          return (
                            <Tooltip
                              text={__("Edit Image", "great-day-improvements")}
                            >
                              <i
                                className="dashicons dashicons-edit edit-image"
                                onClick={open}
                                role="button"
                                tabIndex="0"
                                aria-label="Edit image"
                                onKeyDown={(event) => {
                                  if (
                                    event.key === "Enter" ||
                                    event.key === " "
                                  ) {
                                    event.preventDefault();
                                    event.currentTarget.click();
                                  }
                                }}
                              ></i>
                            </Tooltip>
                          );
                        }}
                      />
                    </MediaUploadCheck>
                    <Tooltip
                      text={__("Remove Image", "great-day-improvements")}
                    >
                      <i
                        className="dashicons dashicons-no-alt remove-image"
                        onClick={() => {
                          setAttributes({
                            imageID: "",
                            imageURL: "",
                            imageAlt: "",
                            imageWidth: "",
                            imageHeight: "",
                          });
                        }}
                        role="button"
                        tabIndex="0"
                        aria-label="Remove image"
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            event.currentTarget.click();
                          }
                        }}
                      ></i>
                    </Tooltip>
                  </div>
                  <div className="img-wrap">
                    <img
                      loading="lazy"
                      width={imageWidth}
                      height={imageHeight}
                      src={imageURL}
                      alt={imageAlt ? imageAlt : "Thumbnail"}
                    />
                  </div>
                 
                </>
              ) : (
                <MediaUploadCheck>
                  <MediaUpload
                    onSelect={(item) => {
                      setAttributes({
                        imageID: item.id,
                        imageURL: item.url,
                        imageAlt: item.alt,
                        imageWidth: item.width,
                        imageHeight: item.height,
                      });
                    }}
                    allowedTypes={["image"]}
                    value={imageURL}
                    render={({ open }) => (
                      <Button onClick={open} className="button">
                        {__("Upload Image", "great-day-improvements")}
                      </Button>
                    )}
                  />
                </MediaUploadCheck>
              )}
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
}
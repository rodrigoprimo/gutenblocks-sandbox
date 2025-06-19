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
  ToggleControl,
  SelectControl,
  TextControl,
} from "@wordpress/components";

/**
 * React hook that is used to mark the packages element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-element/
 */
import { WPElement, useState, useEffect, Fragment } from "@wordpress/element";

import apiFetch from '@wordpress/api-fetch'; // Import apiFetch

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
    sectionTitle,
    sectionDesc,
    showTitle,
    showDesc,
    showOverlay,
    enableFullBlackOverlay,
    showBottomBorder,
    showServiceLocator,
    showCategories,
    imageID,
    imageURL,
    imageAlt,
    imageWidth,
    imageHeight,
    headingColor,
    descColor,
    borderColor,
    contentAlignment,
  } = attributes;
  setAttributes({});

  const [serviceTypes, setServiceType] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServiceType = async () => {
      try {
        const data = await apiFetch({
          path: '/gdi/v1/service-type?limit=5',
        });
        setServiceType(data);
      } catch (error) {
        console.error('Failed to fetch ServiceType:', error);
        setLoading(false);
      } finally {
        setLoading(false);
      }
    };
  
    fetchServiceType();
  }, []);

  const classes = clsx(
    className,
    "hero-banner-section",
    contentAlignment,
    showOverlay && "show-overlay",
    showOverlay && enableFullBlackOverlay && "black-overlay",
    showBottomBorder && "show-bottom-border",
    showServiceLocator && "show-service-locator",
    showCategories && "show-categories"
  );

  const blockStyle = {};
  if (imageURL) {
    blockStyle.backgroundImage = `url(${imageURL})`;
  }

  if (borderColor) {
    blockStyle.borderColor = borderColor;
  }

  const headingStyle = {};
  if (headingColor) {
    headingStyle.color = headingColor;
  }

  const descStyle = {};
  if (descColor) {
    descStyle.color = descColor;
  }

  const blockProps = useBlockProps({
    className: classes,
    style: blockStyle,
  });

  return (
    <Fragment>
      <InspectorControls>
        <div className="great-day-improvements-block-sidebar">
          <PanelBody
            title={__("General Settings", "great-day-improvements")}
            initialOpen={true}
          >
            <div className="great-day-improvements-block-control image-preview image-controle-visible-hover">
              <label
                htmlFor="background-image"
                className="inspector-mb-0"
                style={{ fontSize: "13px" }}
              >
                {__("Background Image", "great-day-improvements")}
              </label>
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
                  <img
                    loading="lazy"
                    width={imageWidth}
                    height={imageHeight}
                    src={imageURL}
                    alt={imageAlt ? imageAlt : "Thumbnail"}
                  />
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
            <br />
            <div className="inspector-field inspector-field-alignment">
              <label htmlFor="content-alignment" className="inspector-mb-0">
                {__("Content Alignment", "great-day-improvements")}
              </label>
              <div className="inspector-field-button-list inspector-field-button-list-fluid">
                <button
                  className={
                    "inspector-button " +
                    ("gdi-align-left" === contentAlignment && "active")
                  }
                  onClick={() => {
                    setAttributes({
                      contentAlignment: "gdi-align-left",
                    });
                  }}
                >
                  <span className="dashicons dashicons-align-pull-left"></span>
                </button>
                <button
                  className={
                    "inspector-button " +
                    ("gdi-align-full" === contentAlignment && "active")
                  }
                  onClick={() => {
                    setAttributes({
                      contentAlignment: "gdi-align-full",
                    });
                  }}
                >
                  <span className="dashicons dashicons-align-wide"></span>
                </button>
                <button
                  className={
                    "inspector-button " +
                    ("gdi-align-right" === contentAlignment && "active")
                  }
                  onClick={() => {
                    setAttributes({
                      contentAlignment: "gdi-align-right",
                    });
                  }}
                >
                  <span className="dashicons dashicons-align-pull-right"></span>
                </button>
              </div>
            </div>
          </PanelBody>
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
              label={__("Show Service Locator", "great-day-improvements")}
              checked={showServiceLocator}
              onChange={(value) => setAttributes({ showServiceLocator: value })}
            />
            {showServiceLocator && (
              <ToggleControl
                label={__("Show Categories", "great-day-improvements")}
                checked={showCategories}
                onChange={(value) => setAttributes({ showCategories: value })}
              />
            )}
            <ToggleControl
              label={__("Show Overlay", "great-day-improvements")}
              checked={showOverlay}
              onChange={(value) => setAttributes({ showOverlay: value })}
            />
            {!showServiceLocator && showOverlay && (
              <ToggleControl
                label={__("Black Overlay on Full Banner", "great-day-improvements")}
                checked={enableFullBlackOverlay}
                onChange={(value) => setAttributes({ enableFullBlackOverlay: value })}
              />
            )}
            <ToggleControl
              label={__("Show Bottom Border", "great-day-improvements")}
              checked={showBottomBorder}
              onChange={(value) => setAttributes({ showBottomBorder: value })}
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
              {
                value: borderColor,
                onChange: (color) => setAttributes({ borderColor: color }),
                label: __("Border Color", "great-day-improvements"),
              },
            ]}
            initialOpen={true}
          />
        </div>
      </InspectorControls>
      <div {...blockProps}>
        <div className="container">
          <div className="hero-banner-inner">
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
                placeholder={__("Enter Description", "great-day-improvements")}
                value={sectionDesc}
                onChange={(value) => setAttributes({ sectionDesc: value })}
                className="section-desc"
                style={descStyle}
              />
            )}
            {showServiceLocator && (
              <div className="service-locator-wrap">
                <form class="service-locator-form">
                  <div className="fields-wrap">
                    <div className="field f-service_type">
                      <input
                        type="text"
                        id="service_type"
                        name="service_type"
                        placeholder="Service Type"
                        className="service-locator-service-type"
                      />
                    </div>
                    <div className="field f-zip_code">
                      <input
                        type="number"
                        id="zip_code"
                        name="zip_code"
                        placeholder="Zip Code"
                        className="service-locator-zip-code"
                      />
                    </div>
                    <button type="submit">Search</button>
                  </div>
                </form>
              </div>
            )}
            {showCategories && showServiceLocator && (
              <div className="categories-list">
                {loading ? (
                  <p>{__("Loading categories...", "great-day-improvements")}</p>
                ) : (
                  <>
                    {Array.isArray(serviceTypes) && serviceTypes.length > 0 ? (
                      serviceTypes.map((serviceType) => (
                        <div className="category" key={serviceType.term_id}>
                          <div className="image-title">
                          <div className="img-wrap">
                            <img
                              src={serviceType.image_url}
                              alt={serviceType.name}
                              width="135"
                              height="135"
                              loading="lazy"
                            />
                            </div>
                            <p>{serviceType.name}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p>
                        {__("No categories found.", "great-day-improvements")}
                      </p>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </Fragment>
  );
}
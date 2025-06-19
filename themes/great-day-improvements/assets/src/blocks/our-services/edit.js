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
  TextControl
} from "@wordpress/components";

import { useEffect, Fragment, useState } from "@wordpress/element";

import clsx from "clsx";

import { leftAlign, rightAlign, centerAlign } from "../icons";

/**
 * React hook that is used to mark the server side render element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-server-side-render/
 */
import ServerSideRender from "@wordpress/server-side-render";

import servicegrid from "../../images/block-layouts/servicegrid.png";
import servicegridwithcol from "../../images/block-layouts/servicegridwithcol.png";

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
  isSelected,
}) {
  const {
    sectionId,
    layout,
    mode,
    selection,
    contentType,
    orderBy,
    postLimit,
    enableTitleArrow,
    columns,
    heading,
    subHeading,
    cards,
    bgColor,
    headingColor,
    subHeadingColor,
    titleColor,
    descriptionColor,
    showHeading,
    showSubHeading,
    headingAlign,
    subHeadingAlign,
	  htmlAnchor,
    linkIconColor
  } = attributes;

  useEffect(() => {
    if (0 === cards.length) {
      initList();
    }
    if (!sectionId) {
      setAttributes({ sectionId: `block-${clientId}` });
    }
  }, []);

  /**
   * Initialize list array
   */
  const initList = () => {
    setAttributes({
      cards: [
        {
          image: {},
          title: "",
          description: "",
          arrowIcon: "",
        },
        {
          image: {},
          title: "",
          description: "",
          arrowIcon: "",
        },
      ],
    });
  };

  /**
   * Add new list item
   */
  const addNewItem = () => {
    const attr = {
      image: {},
      title: "",
      description: "",
      arrowIcon: "",
    };
    setAttributes({
      cards: [...cards, attr],
    });
  };

  /**
   * Change item order in array
   *
   * @param {number} oldIndex
   * @param {number} newIndex
   */
  const moveItem = (oldIndex, newIndex) => {
    const arrayCopy = [...cards];
    arrayCopy[oldIndex] = cards[newIndex];
    arrayCopy[newIndex] = cards[oldIndex];

    setAttributes({
      cards: arrayCopy,
    });
  };

  const classes = clsx(
    className,
    "our-service-grid-wrapper",
    bgColor && "has_bg_color",
    layout === "grid-with-column" && "has_bg_color",
    layout && "wrapper-layout-" + layout
  );

  const cards_grid_main_classes = clsx(
    "service-grid__inner",
    layout && "layout-" + layout,
    columns && "has-" + columns + "-columns"
  );

  // const blockStyle = {};
  // bgColor && ( blockStyle.backgroundColor = bgColor );
  const blockStyle = {
    "--our-services-link-icons-color": linkIconColor || "var(--wp--preset--color--orange)"
  };
  if (layout === "grid-with-column") {
    blockStyle.backgroundColor = bgColor || "var(--wp--preset--color--secondary)";
  } else if (bgColor) {
    blockStyle.backgroundColor = bgColor;
  }

  const headingStyle = {};
  if (headingColor || headingAlign) {
    if (layout === "grid-with-column") {
      headingStyle.color = headingColor || "var(--wp--preset--color--white)";
    } else if (headingColor) {
      headingStyle.color = headingColor;
    }
    headingStyle.textAlign = headingAlign;
  }

  const subHeadingStyle = {};
  if (subHeadingColor || subHeadingAlign) {
    if (layout === "grid-with-column") {
      subHeadingStyle.color =
        subHeadingColor || "var(--wp--preset--color--white)";
    } else if (subHeadingColor) {
      subHeadingStyle.color = subHeadingColor;
    }
    subHeadingStyle.textAlign = subHeadingAlign;
  }

  const titleStyle = {};
  if (layout === "grid-with-column") {
    titleStyle.color = titleColor || "var(--wp--preset--color--white)";
  } else {
    titleStyle.color = titleColor || null;
  }

  const descStyle = {};
  if (layout === "grid-with-column") {
    descStyle.color = descriptionColor || "var(--wp--preset--color--white)";
  } else {
    descStyle.color = descriptionColor || null; // Ensure no style if not provided
  }

  const blockProps = useBlockProps({
    className: classes,
    style: blockStyle,
  });

  const cardItems = cards?.map((data, index) => {
    return (
      <div
        className="service-grid__item show-items-hover-wrap"
        key={`item-${index}`}
      >
        <div className="item-action-wrap small-icons">
          <div className="move-item">
            {0 < index && (
              <Tooltip text={__("Move Left", "great-day-improvements")}>
                <i
                  className="dashicons dashicons-arrow-left-alt2"
                  onClick={() => moveItem(index, index - 1)}
                ></i>
              </Tooltip>
            )}
            {index + 1 < cards.length && (
              <Tooltip text={__("Move Right", "great-day-improvements")}>
                <i
                  className="dashicons dashicons-arrow-right-alt2"
                  onClick={() => moveItem(index, index + 1)}
                ></i>
              </Tooltip>
            )}
          </div>
          <Tooltip text={__("Remove Item", "great-day-improvements")}>
            <i
              className="dashicons dashicons-no-alt remove-item"
              onClick={() => {
                const toDelete = confirm(
                  __(
                    "Are you sure you want to delete this item?",
                    "great-day-improvements"
                  )
                );
                if (true === toDelete) {
                  let arrayCopy = [...cards];
                  arrayCopy.splice(index, 1);
                  setAttributes({ cards: arrayCopy });
                }
              }}
            ></i>
          </Tooltip>
        </div>
        <div className="service-grid__image">
          {!data.image?.url && (
            <div className="image-select-wrap">
              <MediaUploadCheck>
                <MediaUpload
                  onSelect={(media) => {
                    const arrayCopy = [...cards];
                    const tempImage = {
                      id: media.id,
                      url: media.url,
                      alt: media.alt || media.title,
                      width: media.width,
                      height: media.height,
                    };
                    arrayCopy[index].image = tempImage;
                    setAttributes({
                      cards: arrayCopy,
                    });
                  }}
                  allowedTypes={["image"]}
                  value={data.image?.id}
                  render={({ open }) => (
                    <Button onClick={open} className="button">
                      {__("Select Image", "great-day-improvements")}
                    </Button>
                  )}
                />
              </MediaUploadCheck>
            </div>
          )}
          {data.image?.url && (
            <div className="image-preview image-controle-visible-hover">
              <div className="image-controls icon-center-fixed small-icons">
                <MediaUploadCheck>
                  <MediaUpload
                    onSelect={(media) => {
                      const arrayCopy = [...cards];
                      const tempImage = {
                        id: media.id,
                        url: media.url,
                        alt: media.alt || media.title,
                        width: media.width,
                        height: media.height,
                      };
                      arrayCopy[index].image = tempImage;
                      setAttributes({
                        cards: arrayCopy,
                      });
                    }}
                    allowedTypes={["image"]}
                    value={data.image.id}
                    render={({ open }) => (
                      <Tooltip
                        text={__("Replace Image", "great-day-improvements")}
                      >
                        <i
                          onClick={open}
                          icon="edit"
                          className="dashicon dashicons dashicons-edit edit-image edit-img-btn"
                        ></i>
                      </Tooltip>
                    )}
                  />
                  <Tooltip text={__("Remove image", "great-day-improvements")}>
                    <i
                      className="dashicon dashicons dashicons-no-alt remove-image remove-img-btn"
                      onClick={() => {
                        const arrayCopy = [...cards];
                        const tempImage = {
                          id: "",
                          url: "",
                          alt: "",
                          width: "",
                          height: "",
                        };
                        arrayCopy[index].image = tempImage;
                        setAttributes({
                          cards: arrayCopy,
                        });
                      }}
                      icon="remove"
                    ></i>
                  </Tooltip>
                </MediaUploadCheck>
              </div>
              <img
                src={data.image.url}
                alt={data.image.alt}
                width={data.image.width}
                height={data.image.height}
              />
            </div>
          )}
        </div>
        <div className="service-grid__content-box">
          <div className="service-grid__content-box-title">
            <RichText
              tagName="h3"
              value={data.title}
              placeholder={__("Title", "great-day-improvements")}
              style={titleStyle}
              onChange={(title) => {
                const arrayCopy = [...cards];
                arrayCopy[index].title = title;
                setAttributes({
                  cards: arrayCopy,
                });
              }}
              className={`service-grid__content-box__heading ${
                enableTitleArrow && layout === "grid"
                  ? "arrow-icon"
                  : "service-grid__content-box__heading"
              }`}
            />
          </div>
          <RichText
            value={data.description}
            tagName="p"
            placeholder={__("Enter Description", "great-day-improvements")}
            style={descStyle}
            onChange={(description) => {
              const arrayCopy = [...cards];
              arrayCopy[index].description = description;
              setAttributes({
                cards: arrayCopy,
              });
            }}
          />
        </div>
      </div>
    );
  });

  const commonLayoutControl = (
    <>
      <div className="layout-control-wrapper our-service-layout-control">
        <span className="layout-control-label">
          {__("Layout", "great-day-improvements")}
        </span>
        <ButtonGroup>
          <Button
            isPrimary={layout === "grid"}
            onClick={() => setAttributes({ layout: "grid" })}
          >
            <div
              style={{
                backgroundImage: `url(${servicegrid})`,
                backgroundSize: "105%",
                backgroundPosition: "center",
              }}
            ></div>
          </Button>
          <Button
            isPrimary={layout === "grid-with-column"}
            onClick={() => setAttributes({ layout: "grid-with-column" })}
          >
            <div
              style={{
                backgroundImage: `url(${servicegridwithcol})`,
                backgroundSize: "105%",
                backgroundPosition: "center",
              }}
            ></div>
          </Button>
        </ButtonGroup>
      </div>
    </>
  );
  const commonModeControl = (
    <>
      <RadioControl
        label={__("Block Type", "great-day-improvements")}
        selected={mode}
        options={[
          { label: __("Dynamic", "great-day-improvements"), value: "dynamic" },
          { label: __("Manual", "great-day-improvements"), value: "manual" },
        ]}
        onChange={(mode) => {
          setAttributes({ mode: mode });
          if (
            "dynamic" !== mode
          ) {
            setAttributes({ selection: true });
          }
        }}
      />
      {"dynamic" === mode && (
        <SelectControl
          label="Select Content Type"
          value={contentType}
          onChange={(value) => {
            setAttributes({ contentType: value});
          }}
          options={[
            { label: "Services", value: "services" },
            { label: "Featured Projects", value: "projects" },
          ]}
        />
      )}
    </>
  );

  if (!selection) {
    if (!layout) {
      return (
        <Placeholder
          label={__(
            "Select a Service Grid Block Layout",
            "great-day-improvements"
          )}
        >
          {commonLayoutControl}
        </Placeholder>
      );
    } else {
      return (
        <Placeholder
          label={__("Select a Block Type", "great-day-improvements")}
        >
          {commonModeControl}
          {"dynamic" === mode && (
            <Button
              isPrimary
              onClick={() => setAttributes({ selection: true })}
            >
              {__("Apply", "great-day-improvements")}
            </Button>
          )}
        </Placeholder>
      );
    }
  }

  return (
    <Fragment>
      <InspectorControls>
        <div className="great-day-improvements-block-sidebar">
          <PanelBody
            title={__("Settings", "great-day-improvements")}
            initialOpen={true}
          >
            {commonLayoutControl}
            {commonModeControl}
            {"dynamic" === mode && (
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
                    {
                      label: __("Menu Order", "great-day-improvements"),
                      value: "menu_order",
                    },
                  ]}
                  onChange={(value) => {
                    setAttributes({ orderBy: value });
                  }}
                />
              </>
            )}
            <RangeControl
              label={__("Columns", "great-day-improvements")}
              value={columns}
              onChange={(columns) => setAttributes({ columns })}
              min={2}
              max={4}
            />
          </PanelBody>
          <PanelBody
            title={__("Hide/Show Settings", "great-day-improvements")}
            initialOpen={false}
          >
            <ToggleControl
              label={__("Show Heading", "great-day-improvements")}
              checked={showHeading}
              onChange={() => setAttributes({ showHeading: !showHeading })}
            />
            {"grid-with-column" === layout ? (
              <ToggleControl
                label={__("Show Sub Heading", "great-day-improvements")}
                checked={showSubHeading}
                onChange={() =>
                  setAttributes({ showSubHeading: !showSubHeading })
                }
              />
            ) : (
              <ToggleControl
                label={__("Show Title Arrow Icon", "great-day-improvements")}
                checked={enableTitleArrow}
                onChange={() =>
                  setAttributes({ enableTitleArrow: !enableTitleArrow })
                }
              />
            )}
          </PanelBody>
          <PanelBody
            title={__("Alignment Settings", "great-day-improvements")}
            initialOpen={false}
          >
            <div className="setting-row inspector-field-alignment inspector-field inspector-responsive">
              <label>{__("Heading Alignment", "great-day-improvements")}</label>
              <div className="inspector-field-button-list inspector-field-button-list-fluid">
                <button
                  className={`inspector-button ${
                    "left" === headingAlign ? "active" : ""
                  }`}
                  onClick={() => {
                    setAttributes({ headingAlign: "left" });
                  }}
                >
                  {leftAlign}
                </button>
                <button
                  className={`inspector-button ${
                    "center" === headingAlign ? "active" : ""
                  }`}
                  onClick={() => {
                    setAttributes({ headingAlign: "center" });
                  }}
                >
                  {centerAlign}
                </button>
                <button
                  className={`inspector-button ${
                    "right" === headingAlign ? "active" : ""
                  }`}
                  onClick={() => {
                    setAttributes({ headingAlign: "right" });
                  }}
                >
                  {rightAlign}
                </button>
              </div>
              {"grid-with-column" === layout && showSubHeading && (
                <div>
                  <hr />
                  <label>
                    {__("Sub Heading Alignment", "great-day-improvements")}
                  </label>
                  <div className="inspector-field-button-list inspector-field-button-list-fluid">
                    <button
                      className={`inspector-button ${
                        "left" === subHeadingAlign ? "active" : ""
                      }`}
                      onClick={() => {
                        setAttributes({ subHeadingAlign: "left" });
                      }}
                    >
                      {leftAlign}
                    </button>
                    <button
                      className={`inspector-button ${
                        "center" === subHeadingAlign ? "active" : ""
                      }`}
                      onClick={() => {
                        setAttributes({ subHeadingAlign: "center" });
                      }}
                    >
                      {centerAlign}
                    </button>
                    <button
                      className={`inspector-button ${
                        "right" === subHeadingAlign ? "active" : ""
                      }`}
                      onClick={() => {
                        setAttributes({ subHeadingAlign: "right" });
                      }}
                    >
                      {rightAlign}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </PanelBody>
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
                "Enter a word or two — without spaces — to make a unique web address just for this block, called an “anchor”. Then, you’ll be able to link directly to this section of your page. ",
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
                label: __(
                  "Section Sub Heading Color",
                  "great-day-improvements"
                ),
                colorValue: subHeadingColor,
                onColorChange: (value) => {
                  setAttributes({ subHeadingColor: value });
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
                colorValue: descriptionColor,
                onColorChange: (value) => {
                  setAttributes({ descriptionColor: value });
                },
                enableAlpha: true,
              },
              ...(enableTitleArrow && layout === "grid" ? [
                {
                  label: __("Link Icon Color", "great-day-improvements"),
                  colorValue: linkIconColor,
                  onColorChange: (value) => {
                    setAttributes({ linkIconColor: value });
                  },
                  enableAlpha: true,
                },
              ] : []),
            ]}
          ></PanelColorGradientSettings>
        </div>
      </InspectorControls>
      <div {...blockProps}>
        <div className="container">
          {showHeading && (
            <div className="service-grid__detail-wrapper">
              <RichText
                value={heading}
                tagName="h2"
                placeholder={__("Enter Heading", "great-day-improvements")}
                onChange={(heading) => setAttributes({ heading })}
                style={headingStyle}
              />
            </div>
          )}
          {"grid-with-column" === layout && showSubHeading && (
            <RichText
              value={subHeading}
              tagName="p"
              className="section-sub-heading"
              placeholder={__("Enter Sub Heading", "great-day-improvements")}
              onChange={(subHeading) => setAttributes({ subHeading })}
              style={subHeadingStyle}
            />
          )}
          {"manual" === mode ? (
            <>
              <div className={cards_grid_main_classes}>{cardItems}</div>
              {isSelected && (
                <div className="add-item-wrap small-icon">
                  <Tooltip text={__("Add New Item", "great-day-improvements")}>
                    <i
                      className="dashicons dashicons-plus-alt2 add-new-item"
                      onClick={() => {
                        addNewItem();
                      }}
                    ></i>
                  </Tooltip>
                </div>
              )}
            </>
          ) : (
            <ServerSideRender
              block="great-day-improvements/our-services"
              attributes={{
                layout,
                mode,
                orderBy,
                contentType,
                enableTitleArrow,
                columns,
                headingColor,
                titleColor,
                descriptionColor,
                showHeading,
                showSubHeading,
                headingAlign,
                subHeadingAlign,
                linkIconColor
              }}
            />
          )}
        </div>
      </div>
    </Fragment>
  );
}
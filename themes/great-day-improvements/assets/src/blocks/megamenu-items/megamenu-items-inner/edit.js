import { __ } from '@wordpress/i18n';
import { InnerBlocks, InspectorControls, PanelColorSettings, useBlockProps, RichText, MediaUploadCheck, MediaUpload } from '@wordpress/block-editor';
import { Fragment, useEffect, useState } from '@wordpress/element';
import { useSelect } from '@wordpress/data';
import {
    ToggleControl,
    Button,
    Tooltip,
    RadioControl,
    SelectControl,
    ButtonGroup,
    PanelBody,
    RangeControl
} from '@wordpress/components';
import clsx from 'clsx';

import layout1img from "../../../images/block-layouts/menulayout1.png";
import layout2img from "../../../images/block-layouts/menulayout2.png";
import layout3img from "../../../images/block-layouts/menulayout3.png";

export default function TabNavInnerEdit(props) {
    const { attributes, setAttributes, className, clientId, isSelected } = props;
    const { sections, firstColumnWidth, secondColumnWidth, menuTextColor, bgColor, projectInfoTextColor, childMenuTextColor } = attributes;
    const parentAttributes = useSelect((select) => {
        const { getBlockRootClientId, getBlockAttributes } = select('core/block-editor');
        const rootClientId = getBlockRootClientId(clientId);
        return getBlockAttributes(rootClientId);
    }, [clientId]);

    const isVisible = (parentAttributes.selectedTab + 1) === attributes.id;

    const layout1firstColumnStyle = {};
    if (firstColumnWidth) {
        layout1firstColumnStyle.flexBasis = firstColumnWidth;
    }

    const layout1secondColumnStyle = {};
    if (secondColumnWidth) {
        layout1secondColumnStyle.flexBasis = secondColumnWidth;
    }

    const bgColorStyle = {};
    if (parentAttributes.bgColor) {
        setAttributes({ bgColor: parentAttributes.bgColor });
        bgColorStyle.backgroundColor = parentAttributes.bgColor;
    }
    else {
        setAttributes({ bgColor: '' });
    }

    const menuTextColorStyle = {};
    if (menuTextColor) {
        menuTextColorStyle.color = menuTextColor;
    }

    const projectInfoTextStyle = {};
    if (projectInfoTextColor) {
        projectInfoTextStyle.color = projectInfoTextColor;
    }

    const childMenuTextStyle = {};
    if (childMenuTextColor) {
        childMenuTextStyle.color = childMenuTextColor;
    }



    const innerBlockClasses = clsx(
        className,
        'megamenu__content',
        isVisible ? 'is-parent-visible' : 'is-parent-hidden',
    );

    const blockProps = useBlockProps({
        className: innerBlockClasses,
        id: `megamenu-${attributes.blockID}-${attributes.id}`,
        style: bgColorStyle
    });


    const [layout, setLayout] = useState(attributes.layout || '');
    //const [contentBlocks, setContentBlocks] = useState(initialContentBlocks);
    // const [menuSections, setMenuSections] = useState(initialMenuSections);

    const [contentBlocks, setContentBlocks] = useState(
        attributes.contentBlocks.length === 0
            ? [
                {
                    menutitle: '',
                    title: '',
                    menuItems: [{ linkURL: '', images: [{ imageURL: '', linkURL: '' }] }],
                    menuImages: [],
                    informativeText: '',
                },
            ]
            : attributes.contentBlocks || []
    );

    const [menuSections, setMenuSections] = useState(
        attributes.menuSections.length === 0
            ? [
                {
                    menutitle: '',
                    title: '',
                    menuItems: [{ linkURL: '', imageURL: '' }],
                    informativeText: '',
                },
            ] : attributes.menuSections || []);

    const [singleMenu, setSingleMenu] = useState(
        attributes.singleMenu.length === 0
            ? [
                {
                    menuTitle: '',
                },
            ] : attributes.singleMenu || []);

    const updateSection = (updatedSection, sectionIndex) => {
        const updatedSections = [...sections];
        updatedSections[sectionIndex] = updatedSection;
        setAttributes({ sections: updatedSections });
    };
    // Function to add a new section
    const addSection = () => {
        const newSection = {
            id: Date.now(),
            column1Items: [
                { id: Date.now(), title: __("Menu Title", "great-day-improvements") },
            ],
            column2Items: [
                {
                    id: Date.now(),
                    subItems: [
                        {
                            id: Date.now(),
                            imgURL: "",
                            linkURL: "",
                        },
                    ],
                },
            ],
        };
        setAttributes({ sections: [...sections, newSection] });
    };

    // useEffect(() => {
    //     setAttributes({ contentBlocks, menuSections, layout });
    // }, [contentBlocks, menuSections, layout, setAttributes]);

    // Example: Update contentBlocks
    // const updateContentBlock = (index, field, value) => {
    //     const updatedContentBlocks = [...contentBlocks];
    //     updatedContentBlocks[index][field] = value;
    //     setContentBlocks(updatedContentBlocks);
    // };

    const updateContentBlock = (index, key, value) => {
        const updatedBlocks = [...contentBlocks];
        updatedBlocks[index][key] = value;
        setContentBlocks(updatedBlocks);
        setAttributes({ contentBlocks: updatedBlocks });
        console.log(attributes);
    };

    const updateMenuSection = (index, field, value) => {
        const updatedMenuSections = [...menuSections];
        updatedMenuSections[index][field] = value;
        setMenuSections(updatedMenuSections);
        setAttributes({ menuSections: updatedMenuSections });
    };

    const handleLayoutChange = (newLayout) => {
        console.log(newLayout);
        setLayout(newLayout);
        //setAttributes(layout, newLayout);
    };




    const addContentBlock = () => {
        setContentBlocks([
            ...contentBlocks,
            {
                menutitle: '',
                title: '',
                menuItems: [{ linkURL: '', images: [{ imageURL: '', linkURL: '' }] }], // Default one menu item
                menuImages: [],
                informativeText: '',
                layout: layout || 'layout1', // Default layout to 'option1'
            },
        ]);
    };

    const addNewLink = () => {
        const newLink = { menuTitle: '' }; // New link object with empty title
        setSingleMenu([...singleMenu, newLink]); // Add new link to the singleMenu array
    };


    const handleAddNewItem = () => {
        // Create a new section with an empty menu title and items, or duplicate a template section.
        const newSection = {
            menutitle: '', // Empty or default menutitle
            informativeText: '',
            title: '',
            menuItems: [{ serviceLink: '', serviceImage: [] }], // Empty menu items array
        };

        // Add new section to the array
        const updatedSections = [...menuSections, newSection];
        setMenuSections(updatedSections);
        setAttributes({ menuSections: updatedSections });
    };



    useEffect(() => {
        setAttributes({
            contentBlocks,
            layout,
            menuSections,
            singleMenu
        });
    }, [contentBlocks, layout, menuSections, singleMenu, setAttributes]);

    useEffect(() => {
        console.log('Attributes after setting:', attributes);
    }, [attributes]);

    if (!sections.length) {
        setAttributes({
            sections: [
                {
                    id: Date.now(),
                    column1Items: [
                        {
                            id: Date.now(),
                            title: __("Menu Title", "great-day-improvements"),
                            informativeTexts: [
                                __("Menu Informative Text", "great-day-improvements"),
                            ],
                        },
                    ],
                    column2Items: [
                        {
                            id: Date.now(),
                            subItems: [
                                {
                                    id: Date.now(),
                                    imgURL: "",
                                    linkURL: "",
                                },
                            ],
                        },
                    ],
                },
            ],
        });
    }

    return (
        <Fragment>
            <InspectorControls>
                {layout === "layout1" && (
                    <PanelBody title={__('For Layout 1 Column Settings', 'textdomain')} initialOpen={true}>
                        <RangeControl
                            label={__('First Column Width (%)', 'textdomain')}
                            value={parseInt(firstColumnWidth.replace('%', ''))}
                            onChange={(newWidth) => setAttributes({ firstColumnWidth: `${newWidth}%` })}
                            min={10}
                            max={100}
                        />
                        <RangeControl
                            label={__('Second Column Width (%)', 'textdomain')}
                            value={parseInt(secondColumnWidth.replace('%', ''))}
                            onChange={(newWidth) => setAttributes({ secondColumnWidth: `${newWidth}%` })}
                            min={10}
                            max={100}
                        />
                    </PanelBody>
                )}
            </InspectorControls>
            <InspectorControls group='styles'>
                <div className="great-day-improvements-block-sidebar">
                    <PanelColorSettings
                        title={__('Reset Colors', 'great-day-improvements')}
                        colorSettings={[
                            {
                                label: __('Menu Text Color', 'great-day-improvements'),
                                value: menuTextColor,
                                onChange: (value) => {
                                    setAttributes({ menuTextColor: value });
                                }
                            },
                            {
                                label: __('Project Informative Text Color', 'great-day-improvements'),
                                value: projectInfoTextColor,
                                onChange: (value) => {
                                    setAttributes({ projectInfoTextColor: value });
                                }
                            },
                            {
                                label: __('Sub Menu Text Color', 'great-day-improvements'),
                                value: childMenuTextColor,
                                onChange: (value) => {
                                    setAttributes({ childMenuTextColor: value });
                                }
                            },
                        ]}
                    />
                </div>
            </InspectorControls>
            <div {...blockProps}>
                <div className={`megamenu__content-body ${isVisible ? 'is-visible' : 'is-hidden'}`}>
                    {/* Only show Layout Selection if no layout is selected */}
                    {!layout && (
                        // <RadioControl
                        //     label={__('Select Layout for Menu Content', 'great-day-improvements')}
                        //     selected={layout}
                        //     options={[
                        //         { label: __('Layout 1', 'great-day-improvements'), value: 'layout1' },
                        //         { label: __('Layout 2', 'great-day-improvements'), value: 'layout2' },
                        //         { label: __('Layout 3', 'great-day-improvements'), value: 'layout3' },
                        //     ]}
                        //     onChange={handleLayoutChange}
                        // />
                        <div className="layout-control-wrapper megamenu-layout-control">
                            <span className="layout-control-label">
                                {__("Select Layout for Menu Content", "great-day-improvements")}
                            </span>
                            <ButtonGroup>
                                <Button
                                    isPrimary={layout === "layout1"}
                                    onClick={() => setLayout('layout1')}
                                >
                                    <div
                                        style={{
                                            backgroundImage: `url(${layout1img})`,
                                            backgroundSize: "105%",
                                            backgroundPosition: "center",
                                        }}
                                    ></div>
                                </Button>
                                <Button
                                    isPrimary={layout === "layout2"}
                                    onClick={() => setLayout('layout2')}
                                >
                                    <div
                                        style={{
                                            backgroundImage: `url(${layout2img})`,
                                            backgroundSize: "105%",
                                            backgroundPosition: "center",
                                        }}
                                    ></div>
                                </Button>
                                <Button
                                    isPrimary={layout === "layout3"}
                                    onClick={() => setLayout('layout3')}
                                >
                                    <div
                                        style={{
                                            backgroundImage: `url(${layout3img})`,
                                            backgroundSize: "105%",
                                            backgroundPosition: "center",
                                        }}
                                    ></div>
                                </Button>
                            </ButtonGroup>
                        </div>
                    )}

                    {/* Render Content Blocks based on Selected Layout */}
                    {layout === 'layout1' && (
                        <>
                            {contentBlocks && Array.isArray(contentBlocks) && contentBlocks.map((block, index) => (
                                <div key={index} className="megamenu-content-block">

                                    <div className="layout-1 megamenu__content-body--wrapper">
                                        {/* <div className="megamenu__content-body-column1">
                                            <RichText
                                                value={block.menutitle}
                                                tagName="h3"
                                                placeholder={__("Add Your Menu Title", "great-day-improvements")}
                                                onChange={(text) => updateContentBlock(index, 'menutitle', text)}
                                                className="megamenu-child__title"
                                            />
                                        </div> */}
                                        <div className="megamenu__content-body-column1" style={layout1firstColumnStyle}>
                                            {/* <RichText
                                                tagName="h4"
                                                placeholder={__('Add Informative Title', 'great-day-improvements')}
                                                value={block.title}
                                                onChange={(text) => updateContentBlock(index, 'title', text)}
                                            /> */}
                                            <ul className="menu-links__row">
                                                {block.menuItems && Array.isArray(block.menuItems) && block.menuItems.map((item, itemIndex) => (
                                                    <li key={itemIndex} className="menu-links__item show-items-hover-wrap" data-attr-id={`menu-item-${itemIndex}`} style={menuTextColorStyle}>
                                                        <div className="item-action-wrap small-icons">
                                                            <div className="move-item">
                                                                {0 < itemIndex && (
                                                                    <Tooltip text={__('Move Up', 'great-day-improvements')}>
                                                                        <span
                                                                            className="dashicons dashicons-arrow-up-alt2 move-up"
                                                                            aria-hidden="true"
                                                                            onClick={() => {
                                                                                const updatedMenuItems = [...block.menuItems];
                                                                                // Swap the current item with the one above
                                                                                const temp = updatedMenuItems[itemIndex - 1];
                                                                                updatedMenuItems[itemIndex - 1] = updatedMenuItems[itemIndex];
                                                                                updatedMenuItems[itemIndex] = temp;

                                                                                // Update the block attributes with the new order
                                                                                updateContentBlock(index, 'menuItems', updatedMenuItems);
                                                                            }}
                                                                        ></span>
                                                                    </Tooltip>
                                                                )}
                                                                {itemIndex + 1 < block.menuItems.length && (
                                                                    <Tooltip text={__('Move Down', 'great-day-improvements')}>
                                                                        <span
                                                                            className="dashicons dashicons-arrow-down-alt2 move-down"
                                                                            onClick={() => {
                                                                                const updatedMenuItems = [...block.menuItems];
                                                                                // Swap the current item with the one above
                                                                                const temp = updatedMenuItems[itemIndex + 1];
                                                                                updatedMenuItems[itemIndex + 1] = updatedMenuItems[itemIndex];
                                                                                updatedMenuItems[itemIndex] = temp;

                                                                                // Update the block attributes with the new order
                                                                                updateContentBlock(index, 'menuItems', updatedMenuItems);
                                                                            }}
                                                                        ></span>
                                                                    </Tooltip>
                                                                )}
                                                            </div>
                                                            {1 < block.menuItems.length && (
                                                                <Tooltip text={__('Remove Item', 'great-day-improvements')}>
                                                                    <i className="remove-item dashicons dashicons-no-alt"
                                                                        onClick={() => {
                                                                            let toDelete = confirm(__('Are you sure you want to delete this item?', 'great-day-improvements'));
                                                                            if (true === toDelete) {
                                                                                let arrayCopy = [...block.menuItems];
                                                                                arrayCopy.splice(itemIndex, 1);
                                                                                updateContentBlock(index, 'menuItems', arrayCopy);
                                                                            }
                                                                        }}
                                                                    ></i>
                                                                </Tooltip>
                                                            )}
                                                        </div>
                                                        <RichText
                                                            tagName="a"
                                                            placeholder={__('SubMenu Title', 'great-day-improvements')}
                                                            value={item.linkURL}
                                                            onChange={(value) => {
                                                                const updatedItems = [...block.menuItems];
                                                                updatedItems[itemIndex].linkURL = value;
                                                                updateContentBlock(index, 'menuItems', updatedItems);
                                                            }}
                                                        />
                                                    </li>
                                                ))}
                                                {isSelected && (
                                                    <div className="add-item-wrap small-icon">
                                                        <Tooltip text={__('Add New SubMenu Title', 'great-day-improvements')}>
                                                            <i
                                                                className="dashicons dashicons-plus add-new-item"
                                                                onClick={() => {
                                                                    const updatedItems = [
                                                                        ...(block.menuItems || []),
                                                                        { linkURL: '', images: [{ imageURL: '', linkURL: '' }] }
                                                                    ];
                                                                    updateContentBlock(index, 'menuItems', updatedItems);
                                                                }}
                                                            ></i>
                                                        </Tooltip>
                                                    </div>
                                                )}
                                            </ul>
                                        </div>
                                        <div className="megamenu__content-body-column2" style={layout1secondColumnStyle}>
                                            <div className="submenu-item-wrapper">
                                                {block.menuItems && Array.isArray(block.menuItems) && block.menuItems.map((item, itemIndex) => (
                                                    <div key={itemIndex} className="submenu-item-images" data-attr-href={`menu-item-${itemIndex}`}>
                                                        {item.images && Array.isArray(item.images) && item.images.map((image, imageIndex) => (
                                                            <div key={imageIndex} className={` ${image.displayOption === 'imageWithLink' ? 'menu-item-image-link' : 'menu-item-image'}`}>
                                                                {!image.displayOption && imageIndex === 0 && (
                                                                    <SelectControl
                                                                        label={__('Select Option to Have Image Only or Image with Title', 'great-day-improvements')}
                                                                        value={image.displayOption || ''}
                                                                        options={[
                                                                            { label: __('Select Option', 'great-day-improvements'), value: '' },
                                                                            { label: __('Image Only', 'great-day-improvements'), value: 'imageOnly' },
                                                                            { label: __('Image with Link', 'great-day-improvements'), value: 'imageWithLink' },
                                                                        ]}
                                                                        onChange={(newOption) => {
                                                                            const updatedItems = [...block.menuItems];
                                                                            updatedItems[itemIndex].images[imageIndex].displayOption = newOption;
                                                                            updateContentBlock(index, 'menuItems', updatedItems);
                                                                        }}
                                                                    />
                                                                )}
                                                                {image.displayOption && (
                                                                    <>
                                                                        <div className='show-items-hover-wrap'>
                                                                            <div className="item-action-wrap small-icons">
                                                                                <div className="move-item">
                                                                                    {0 < imageIndex && (
                                                                                        <Tooltip text={__('Move Left', 'great-day-improvements')}>
                                                                                            <i
                                                                                                className="dashicons dashicons-arrow-left-alt2 move-left"
                                                                                                onClick={() => {
                                                                                                    const updatedItems = [...block.menuItems];
                                                                                                    const [movedImage] = updatedItems[itemIndex].images.splice(imageIndex, 1);
                                                                                                    updatedItems[itemIndex].images.splice(imageIndex - 1, 0, movedImage);
                                                                                                    updateContentBlock(index, 'menuItems', updatedItems);
                                                                                                }}
                                                                                            ></i>
                                                                                        </Tooltip>
                                                                                    )}
                                                                                    {imageIndex + 1 < block.menuItems[itemIndex].images.length && (
                                                                                        <Tooltip text={__('Move Right', 'great-day-improvements')}>
                                                                                            <i
                                                                                                className="dashicons dashicons-arrow-right-alt2 move-right"
                                                                                                onClick={() => {
                                                                                                    const updatedItems = [...block.menuItems];
                                                                                                    const [movedImage] = updatedItems[itemIndex].images.splice(imageIndex, 1);
                                                                                                    updatedItems[itemIndex].images.splice(imageIndex + 1, 0, movedImage);
                                                                                                    updateContentBlock(index, 'menuItems', updatedItems);
                                                                                                }}
                                                                                            ></i>
                                                                                        </Tooltip>
                                                                                    )}

                                                                                </div>
                                                                                <Tooltip text={__("Remove Item", "great-day-improvements")}>
                                                                                    <i
                                                                                        className="remove-item dashicons dashicons-no-alt"
                                                                                        onClick={() => {
                                                                                            let toDelete = confirm(__('Are you sure you want to delete this item?', 'great-day-improvements'));
                                                                                            if (true === toDelete) {
                                                                                                const updatedItems = [...block.menuItems];
                                                                                                updatedItems[itemIndex].images = updatedItems[itemIndex].images.filter((_, i) => i !== imageIndex);
                                                                                                updateContentBlock(index, 'menuItems', updatedItems);
                                                                                            }
                                                                                        }}
                                                                                    ></i>
                                                                                </Tooltip>
                                                                            </div>
                                                                        </div>
                                                                        {!image.imageURL && (
                                                                            <MediaUploadCheck>
                                                                                <MediaUpload
                                                                                    onSelect={(media) => {
                                                                                        const updatedItems = [...block.menuItems];
                                                                                        updatedItems[itemIndex].images[imageIndex] = {
                                                                                            ...updatedItems[itemIndex].images[imageIndex],
                                                                                            imageURL: media.url,
                                                                                            imageAlt: media.alt || media.title,
                                                                                            imageWidth: media.width,
                                                                                            imageHeight: media.height,
                                                                                        };

                                                                                        updateContentBlock(index, 'menuItems', updatedItems);
                                                                                    }}
                                                                                    allowedTypes={['image']}
                                                                                    value={image.imageURL}
                                                                                    render={({ open }) => (
                                                                                        <Button onClick={open} className="button">
                                                                                            {__('Upload Image', 'great-day-improvements')}
                                                                                        </Button>
                                                                                    )}
                                                                                />
                                                                            </MediaUploadCheck>
                                                                        )}
                                                                        {image.imageURL && (
                                                                            <div className='image-preview image-controle-visible-hover'>
                                                                                <div className="image-controls icon-center-fixed">
                                                                                    <MediaUploadCheck>
                                                                                        <MediaUpload
                                                                                            onSelect={(media) => {
                                                                                                const updatedItems = [...block.menuItems];
                                                                                                updatedItems[itemIndex].images[imageIndex] = {
                                                                                                    ...updatedItems[itemIndex].images[imageIndex],
                                                                                                    imageURL: media.url,
                                                                                                    imageAlt: media.alt || media.title,
                                                                                                    imageWidth: media.width,
                                                                                                    imageHeight: media.height,
                                                                                                };
                                                                                                // Update the block's content
                                                                                                updateContentBlock(index, 'menuItems', updatedItems);
                                                                                            }}
                                                                                            allowedTypes={['image']}
                                                                                            value={image.imageURL}
                                                                                            render={({ open }) => (
                                                                                                <Tooltip text={__("Replace Image", "great-day-improvements")}>
                                                                                                    <i className="dashicons dashicons-edit edit-image" onClick={open}></i>
                                                                                                </Tooltip>
                                                                                            )}
                                                                                        />
                                                                                    </MediaUploadCheck>

                                                                                </div>
                                                                                <img src={image.imageURL} alt={`Image ${imageIndex + 1}`} width={image.imageWidth} height={image.imageHeight} className="link-image" />
                                                                            </div>


                                                                        )}
                                                                        {image.displayOption === 'imageWithLink' && (
                                                                            <RichText
                                                                                tagName="a"
                                                                                value={image.linkURL}
                                                                                placeholder={__('Add Link Title', 'great-day-improvements')}
                                                                                onChange={(value) => {
                                                                                    const updatedItems = [...block.menuItems];
                                                                                    updatedItems[itemIndex].images[imageIndex].linkURL = value;
                                                                                    updateContentBlock(index, 'menuItems', updatedItems);
                                                                                }}
                                                                                style={childMenuTextStyle}
                                                                            />
                                                                        )}
                                                                    </>
                                                                )}
                                                            </div>
                                                        ))}
                                                        {isSelected && (
                                                            <div className="add-item-wrap small-icon">
                                                                <Tooltip text={__('Add New Image', 'great-day-improvements')}>
                                                                    <i
                                                                        className="dashicons dashicons-plus add-new-item"
                                                                        onClick={() => {
                                                                            const updatedItems = [...block.menuItems];
                                                                            const selectedOption = item.images[0]?.displayOption || 'imageOnly'; // Get the displayOption of the first image or default to 'imageOnly'
                                                                            updatedItems[itemIndex].images.push({ imageURL: '', linkURL: '', displayOption: selectedOption });
                                                                            updateContentBlock(index, 'menuItems', updatedItems);
                                                                        }}
                                                                    ></i>
                                                                </Tooltip>
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            ))}
                        </>
                    )}
                    {layout === 'layout2' && (
                        <div className="layout-2 megamenu__content-body--wrapper">
                            {sections.map((section, sectionIndex) => (
                                <>
                                    {/* Column 1 */}
                                    <div className="megamenu__content-body-column1">
                                        <ul className='layout-2-menu__links-wrapper'>
                                            {section.column1Items.map((item, itemIndex) => (
                                                <li key={item.id} data-id={item.id} className='show-items-hover-wrap' style={menuTextColorStyle}>
                                                    <div className="item-action-wrap small-icons">
                                                        <div className="move-item">
                                                            {/* Move Up */}
                                                            {itemIndex > 0 && (
                                                                <Tooltip text={__('Move Up', 'great-day-improvements')}>
                                                                    <i
                                                                        className="dashicons dashicons-arrow-up-alt2 move-up"
                                                                        onClick={() => {
                                                                            const updatedColumn1Items = [...section.column1Items];
                                                                            const updatedColumn2Items = [...section.column2Items];

                                                                            // Move item in column1Items
                                                                            const [movedItem1] = updatedColumn1Items.splice(itemIndex, 1);
                                                                            updatedColumn1Items.splice(itemIndex - 1, 0, movedItem1);

                                                                            // Move corresponding item in column2Items
                                                                            const movedItem2Index = updatedColumn2Items.findIndex((col2Item) => col2Item.id === item.id);
                                                                            if (movedItem2Index > 0) {
                                                                                const [movedItem2] = updatedColumn2Items.splice(movedItem2Index, 1);
                                                                                updatedColumn2Items.splice(movedItem2Index - 1, 0, movedItem2);
                                                                            }

                                                                            const updatedSection = {
                                                                                ...section,
                                                                                column1Items: updatedColumn1Items,
                                                                                column2Items: updatedColumn2Items,
                                                                            };
                                                                            updateSection(updatedSection, sectionIndex);
                                                                        }}
                                                                    ></i>
                                                                </Tooltip>
                                                            )}
                                                            {/* Move Down */}
                                                            {itemIndex + 1 < section.column1Items.length && (
                                                                <Tooltip text={__('Move Down', 'great-day-improvements')}>
                                                                    <i
                                                                        className="dashicons dashicons-arrow-down-alt2 move-down"
                                                                        onClick={() => {
                                                                            const updatedColumn1Items = [...section.column1Items];
                                                                            const updatedColumn2Items = [...section.column2Items];

                                                                            // Move item in column1Items
                                                                            const [movedItem1] = updatedColumn1Items.splice(itemIndex, 1);
                                                                            updatedColumn1Items.splice(itemIndex + 1, 0, movedItem1);

                                                                            // Move corresponding item in column2Items
                                                                            const movedItem2Index = updatedColumn2Items.findIndex((col2Item) => col2Item.id === item.id);
                                                                            if (movedItem2Index + 1 < updatedColumn2Items.length) {
                                                                                const [movedItem2] = updatedColumn2Items.splice(movedItem2Index, 1);
                                                                                updatedColumn2Items.splice(movedItem2Index + 1, 0, movedItem2);
                                                                            }

                                                                            const updatedSection = {
                                                                                ...section,
                                                                                column1Items: updatedColumn1Items,
                                                                                column2Items: updatedColumn2Items,
                                                                            };
                                                                            updateSection(updatedSection, sectionIndex);
                                                                        }}
                                                                    ></i>
                                                                </Tooltip>
                                                            )}
                                                        </div>
                                                        {/* Delete */}
                                                        {1 < section.column1Items.length && (
                                                            <Tooltip text={__('Remove Item', 'great-day-improvements')}>
                                                                <i
                                                                    className="dashicons dashicons-no-alt remove-item"
                                                                    onClick={() => {
                                                                        const toDelete = confirm(__('Are you sure you want to delete this item?', 'great-day-improvements'));
                                                                        if (toDelete) {
                                                                            const updatedColumn1Items = section.column1Items.filter((_, idx) => idx !== itemIndex);
                                                                            const updatedColumn2Items = section.column2Items.filter((column2Item) => column2Item.id !== item.id);

                                                                            const updatedSection = {
                                                                                ...section,
                                                                                column1Items: updatedColumn1Items,
                                                                                column2Items: updatedColumn2Items,
                                                                            };

                                                                            updateSection(updatedSection, sectionIndex);
                                                                        }
                                                                    }}
                                                                ></i>
                                                            </Tooltip>
                                                        )}
                                                    </div>
                                                    <RichText
                                                        tagName="span"
                                                        value={item.title}
                                                        placeholder={__("Add Item Title", "great-day-improvements")}
                                                        onChange={(value) => {
                                                            const updatedItems = [...section.column1Items];
                                                            updatedItems[itemIndex].title = value;
                                                            const updatedSection = {
                                                                ...section,
                                                                column1Items: updatedItems,
                                                            };
                                                            updateSection(updatedSection, sectionIndex);
                                                        }}
                                                    />

                                                    <div className="informative-title-wrapper">
                                                        {/* Render each informativeText */}
                                                        {item.informativeTexts &&
                                                            item.informativeTexts.map(
                                                                (informativeText, infoIndex) => (
                                                                    <>
                                                                        <RichText
                                                                            key={infoIndex}
                                                                            tagName="span"
                                                                            value={informativeText}
                                                                            placeholder={__(
                                                                                "Add Menu Informative Text",
                                                                                "great-day-improvements"
                                                                            )}
                                                                            onChange={(value) => {
                                                                                const updatedItems = [
                                                                                    ...section.column1Items,
                                                                                ];
                                                                                updatedItems[
                                                                                    itemIndex
                                                                                ].informativeTexts[infoIndex] =
                                                                                    value;
                                                                                const updatedSection = {
                                                                                    ...section,
                                                                                    column1Items: updatedItems,
                                                                                };
                                                                                updateSection(
                                                                                    updatedSection,
                                                                                    sectionIndex
                                                                                );
                                                                            }}

                                                                        />
                                                                        {infoIndex <
                                                                            item.informativeTexts.length - 1 && (
                                                                                <span className="info-dot-separator">
                                                                                </span>
                                                                            )}
                                                                    </>
                                                                )
                                                            )}

                                                        {/* Button to Add More Informative Text */}
                                                        <div className="add-item-wrap small-icon">
                                                            <Tooltip text={__('Add More Informative Text', 'great-day-improvements')}>
                                                                <i
                                                                    className="add-new-item dashicons dashicons-plus"
                                                                    aria-hidden="true"
                                                                    onClick={() => {
                                                                        const updatedItems = [
                                                                            ...section.column1Items,
                                                                        ];
                                                                        const newInformativeText = __('New Informative Text', 'great-day-improvements'); // Default placeholder text
                                                                        if (!updatedItems[itemIndex].informativeTexts) {
                                                                            updatedItems[itemIndex].informativeTexts = [];
                                                                        }
                                                                        updatedItems[itemIndex].informativeTexts.push(newInformativeText);

                                                                        const updatedSection = {
                                                                            ...section,
                                                                            column1Items: updatedItems,
                                                                        };
                                                                        updateSection(
                                                                            updatedSection,
                                                                            sectionIndex
                                                                        );
                                                                    }}
                                                                ></i>
                                                            </Tooltip>
                                                        </div>
                                                    </div>

                                                </li>
                                            ))}
                                        </ul>
                                        <div className="add-item-wrap small-icon">
                                            <Tooltip text={__('Add New SubMenu', 'great-day-improvements')}>
                                                <i
                                                    className="add-new-item dashicons dashicons-plus"
                                                    aria-hidden="true"
                                                    onClick={() => {
                                                        const newId = Date.now();

                                                        // New Column 1 Item
                                                        const newItem = {
                                                            id: newId,
                                                            title: __("Menu Title", "great-day-improvements"),
                                                            informativeTexts: [
                                                                __("Menu Informative Text", "great-day-improvements"),
                                                            ],
                                                        };
                                                        const updatedColumn1Items = [...section.column1Items, newItem];

                                                        // New Column 2 Item with SubItems
                                                        const newColumn2Item = {
                                                            id: newId,
                                                            subItems: [
                                                                {
                                                                    id: Date.now(),
                                                                    imgURL: "",
                                                                    linkURL: "",
                                                                },
                                                            ],
                                                        };
                                                        const updatedColumn2Items = [...section.column2Items, newColumn2Item];

                                                        // Update Section
                                                        const updatedSection = {
                                                            ...section,
                                                            column1Items: updatedColumn1Items,
                                                            column2Items: updatedColumn2Items,
                                                        };
                                                        updateSection(updatedSection, sectionIndex);
                                                    }}
                                                ></i>
                                            </Tooltip>
                                        </div>

                                    </div>

                                    {/* Column 2 */}
                                    <div className="megamenu__content-body-column2">
                                        <RichText
                                            tagName="span"
                                            placeholder={__('Add Project Informative Title', 'great-day-improvements')}
                                            value={section.projectTitle || ''}
                                            onChange={(text) => {
                                                const updatedSection = { ...section, projectTitle: text };
                                                updateSection(updatedSection, sectionIndex);
                                            }}
                                            className='proj-informative-title'
                                            style={projectInfoTextStyle}
                                        />
                                        <ul>
                                            {section.column2Items.map((item, itemIndex) => (

                                                <li key={item.id} data-id={item.id}>
                                                    {/* Render Sub-Items */}
                                                    <ul>
                                                        {item.subItems.map((subItem, subItemIndex) => (
                                                            <li key={subItem.id} className='show-items-hover-wrap'>
                                                                <div className="item-action-wrap small-icons">
                                                                    <div className="move-item">
                                                                        {0 < subItemIndex && (
                                                                            <Tooltip text={__('Move Up', 'great-day-improvements')}>
                                                                                <span
                                                                                    className="dashicons dashicons-arrow-up-alt2 move-left"
                                                                                    aria-hidden="true"
                                                                                    onClick={() => {
                                                                                        const updatedSubItems = [...item.subItems];
                                                                                        const [movedSubItem] = updatedSubItems.splice(subItemIndex, 1);
                                                                                        updatedSubItems.splice(subItemIndex - 1, 0, movedSubItem);

                                                                                        const updatedItems = [...section.column2Items];
                                                                                        updatedItems[itemIndex].subItems = updatedSubItems;

                                                                                        const updatedSection = {
                                                                                            ...section,
                                                                                            column2Items: updatedItems,
                                                                                        };
                                                                                        updateSection(updatedSection, sectionIndex);
                                                                                    }}
                                                                                ></span>
                                                                            </Tooltip>
                                                                        )}
                                                                        {subItemIndex + 1 < item.subItems.length && (
                                                                            <Tooltip text={__('Move Down', 'great-day-improvements')}>
                                                                                <span
                                                                                    className="dashicons dashicons-arrow-down-alt2 move-right"
                                                                                    onClick={() => {
                                                                                        const updatedSubItems = [...item.subItems];
                                                                                        const [movedSubItem] = updatedSubItems.splice(subItemIndex, 1);
                                                                                        updatedSubItems.splice(subItemIndex + 1, 0, movedSubItem);

                                                                                        const updatedItems = [...section.column2Items];
                                                                                        updatedItems[itemIndex].subItems = updatedSubItems;

                                                                                        const updatedSection = {
                                                                                            ...section,
                                                                                            column2Items: updatedItems,
                                                                                        };
                                                                                        updateSection(updatedSection, sectionIndex);
                                                                                    }}
                                                                                ></span>
                                                                            </Tooltip>
                                                                        )}
                                                                    </div>
                                                                    {1 < item.subItems.length && (
                                                                        <Tooltip text={__('Remove Item', 'great-day-improvements')}>
                                                                            <i className="remove-item dashicons dashicons-no-alt"
                                                                                onClick={() => {
                                                                                    let toDelete = confirm(__('Are you sure you want to delete this item?', 'great-day-improvements'));
                                                                                    if (true === toDelete) {
                                                                                        const updatedSubItems = item.subItems.filter(
                                                                                            (_, idx) => idx !== subItemIndex
                                                                                        );
                                                                                        const updatedItems = [...section.column2Items];
                                                                                        updatedItems[itemIndex].subItems = updatedSubItems;

                                                                                        const updatedSection = {
                                                                                            ...section,
                                                                                            column2Items: updatedItems,
                                                                                        };
                                                                                        updateSection(updatedSection, sectionIndex);
                                                                                    }
                                                                                }}
                                                                            ></i>
                                                                        </Tooltip>
                                                                    )}
                                                                </div>
                                                                {/* Image Upload */}
                                                                {!subItem.imgURL ? (
                                                                    // Upload a new image
                                                                    <MediaUpload
                                                                        onSelect={(media) => {
                                                                            const updatedSubItems = [...item.subItems];
                                                                            updatedSubItems[subItemIndex].imgURL = media.url;
                                                                            updatedSubItems[subItemIndex].imgWidth = media.width;
                                                                            updatedSubItems[subItemIndex].imgHeight = media.height;
                                                                            updatedSubItems[subItemIndex].imgAlt = media.alt || media.title;
                                                                            const updatedItems = [...section.column2Items];
                                                                            updatedItems[itemIndex].subItems = updatedSubItems;
                                                                            const updatedSection = {
                                                                                ...section,
                                                                                column2Items: updatedItems,
                                                                            };
                                                                            updateSection(updatedSection, sectionIndex);
                                                                        }}
                                                                        allowedTypes={["image"]}
                                                                        render={({ open }) => (
                                                                            <button
                                                                                type="button"
                                                                                className="button button-secondary"
                                                                                onClick={open}
                                                                            >
                                                                                {__("Upload Image", "great-day-improvements")}
                                                                            </button>
                                                                        )}
                                                                    />
                                                                ) : (
                                                                    // Replace an existing image
                                                                    <div className="image-preview image-controle-visible-hover">
                                                                        <div className="image-controls icon-center-fixed">
                                                                            {/* Replace Image */}
                                                                            <MediaUploadCheck>
                                                                                <MediaUpload
                                                                                    onSelect={(media) => {
                                                                                        const updatedSubItems = [...item.subItems];
                                                                                        updatedSubItems[subItemIndex].imgURL = media.url;
                                                                                        updatedSubItems[subItemIndex].imgWidth = media.width;
                                                                                        updatedSubItems[subItemIndex].imgHeight = media.height;
                                                                                        updatedSubItems[subItemIndex].imgAlt = media.alt || media.title;
                                                                                        const updatedItems = [...section.column2Items];
                                                                                        updatedItems[itemIndex].subItems = updatedSubItems;
                                                                                        const updatedSection = {
                                                                                            ...section,
                                                                                            column2Items: updatedItems,
                                                                                        };
                                                                                        updateSection(updatedSection, sectionIndex);
                                                                                    }}
                                                                                    allowedTypes={["image"]}
                                                                                    render={({ open }) => (
                                                                                        <Tooltip
                                                                                            text={__("Replace Image", "great-day-improvements")}
                                                                                        >
                                                                                            <i
                                                                                                className="dashicons dashicons-edit edit-image"
                                                                                                onClick={open}
                                                                                            ></i>
                                                                                        </Tooltip>
                                                                                    )}
                                                                                />
                                                                            </MediaUploadCheck>
                                                                        </div>
                                                                        <img src={subItem.imgURL} alt={subItem.imageAlt} width={subItem.imageWidth} height={subItem.imageHeight} />
                                                                    </div>
                                                                )}


                                                                {/* Link Input */}
                                                                <RichText
                                                                    tagName="a"
                                                                    value={subItem.linkURL}
                                                                    placeholder={__("Add Link", "great-day-improvements")}
                                                                    onChange={(value) => {
                                                                        const updatedSubItems = [...item.subItems];
                                                                        updatedSubItems[subItemIndex].linkURL = value;
                                                                        const updatedItems = [...section.column2Items];
                                                                        updatedItems[itemIndex].subItems = updatedSubItems;
                                                                        const updatedSection = {
                                                                            ...section,
                                                                            column2Items: updatedItems,
                                                                        };
                                                                        updateSection(updatedSection, sectionIndex);
                                                                    }}
                                                                    style={childMenuTextStyle}
                                                                />
                                                            </li>
                                                        ))}
                                                    </ul>

                                                    <div className="add-item-wrap small-icon">
                                                        <Tooltip text={__('Add More Image and Link', 'great-day-improvements')}>
                                                            <i
                                                                className="add-new-item dashicons dashicons-plus"
                                                                aria-hidden="true"
                                                                onClick={() => {
                                                                    const newSubItem = {
                                                                        id: Date.now(),
                                                                        imgURL: "",
                                                                        linkURL: "",
                                                                    };
                                                                    const updatedSubItems = [...item.subItems, newSubItem];
                                                                    const updatedItems = [...section.column2Items];
                                                                    updatedItems[itemIndex].subItems = updatedSubItems;
                                                                    const updatedSection = {
                                                                        ...section,
                                                                        column2Items: updatedItems,
                                                                    };
                                                                    updateSection(updatedSection, sectionIndex);
                                                                }}
                                                            ></i>
                                                        </Tooltip>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </>
                            ))}

                            {/* Add New Section */}
                            {/* <Button isPrimary onClick={addSection}>
                             {__("Add Section", "great-day-improvements")}
                         </Button> */}

                        </div>
                    )}
                    {layout === 'layout3' && (

                        <div className="layout-3 megamenu__content-body--wrapper">
                            <ul className="megamenu__content-submenu-img-link">
                                {singleMenu.map((item, itemIndex) => (
                                    <li key={itemIndex} className="menu-links__item show items-hover-wrap" style={menuTextColorStyle}>
                                        <div className="item-action-wrap small-icons">
                                            <div className="move-item">
                                                {/* Move Up */}
                                                {itemIndex > 0 && (
                                                    <Tooltip text={__('Move Up', 'great-day-improvements')}>
                                                        <span
                                                            className="dashicons dashicons-arrow-up-alt2 move-up"
                                                            aria-hidden="true"
                                                            onClick={() => {
                                                                const updatedItems = [...singleMenu];
                                                                const [movedItem] = updatedItems.splice(itemIndex, 1); // Remove the current item
                                                                updatedItems.splice(itemIndex - 1, 0, movedItem); // Insert at the new position
                                                                setSingleMenu(updatedItems);
                                                            }}
                                                        ></span>
                                                    </Tooltip>
                                                )}
                                                {/* Move Down */}
                                                {itemIndex + 1 < singleMenu.length && (
                                                    <Tooltip text={__('Move Down', 'great-day-improvements')}>
                                                        <span
                                                            className="dashicons dashicons-arrow-down-alt2 move-down"
                                                            aria-hidden="true"
                                                            onClick={() => {
                                                                const updatedItems = [...singleMenu];
                                                                const [movedItem] = updatedItems.splice(itemIndex, 1); // Remove the current item
                                                                updatedItems.splice(itemIndex + 1, 0, movedItem); // Insert at the new position
                                                                setSingleMenu(updatedItems);
                                                            }}
                                                        ></span>
                                                    </Tooltip>
                                                )}
                                            </div>
                                            {/* Delete */}
                                            {singleMenu.length > 1 && (
                                                <Tooltip text={__('Remove Item', 'great-day-improvements')}>
                                                    <i
                                                        className="remove-item dashicons dashicons-no-alt"
                                                        onClick={() => {
                                                            const toDelete = confirm(__('Are you sure you want to delete this item?', 'great-day-improvements'));
                                                            if (toDelete) {
                                                                const updatedItems = singleMenu.filter((_, idx) => idx !== itemIndex); // Remove the selected item
                                                                setSingleMenu(updatedItems);
                                                            }
                                                        }}
                                                    ></i>
                                                </Tooltip>
                                            )}
                                        </div>
                                        {/* Editable Link Title */}
                                        <RichText
                                            tagName="a"
                                            placeholder={__('Add Link', 'great-day-improvements')}
                                            value={item.menuTitle}
                                            onChange={(value) => {
                                                const updatedItems = [...singleMenu];
                                                updatedItems[itemIndex].menuTitle = value; // Update the menu title
                                                setSingleMenu(updatedItems);
                                            }}
                                        />
                                    </li>
                                ))}
                            </ul>
                            <div className="add-item-wrap small-icon">
                                <Tooltip text={__('Add New Link', 'great-day-improvements')}>
                                    <i
                                        className="add-new-item dashicons dashicons-plus"
                                        aria-hidden="true"
                                        onClick={() => {
                                            addNewLink();
                                        }}
                                    ></i>
                                </Tooltip>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </Fragment>
    );
}

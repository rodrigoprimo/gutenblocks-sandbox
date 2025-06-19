/**
 * React hook that is used to mark the block wrapper element.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-block-editor/
 */
import { InnerBlocks, useBlockProps, RichText } from '@wordpress/block-editor';
import clsx from 'clsx';

/**
 * The save function defines the structure of your block when it is saved to the database.
 * This represents what the block will render on the front end of the site.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#save
 *
 * @return {WPElement} Element to render.
 */
export default function save({ attributes, className }) {
    console.log('Attributes in save:', attributes);
    const {
        layout,
        contentBlocks,
        menuSections,
        singleMenu,
        sections,
        firstColumnWidth,
        secondColumnWidth,
        bgColor,
        menuTextColor,
        projectInfoTextColor,
        childMenuTextColor
        
    } = attributes;

    const innerBlockClasses = clsx(
        className,
        'megamenu__content',
        layout === 'layout3' && 'single-sub-child'
    );

    const bgColorStyle = {};
	if (bgColor) {
		bgColorStyle.backgroundColor = bgColor;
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

    const blockProps = useBlockProps.save({
        className: innerBlockClasses,
        id: `megamenu-${attributes.parentBlockId}-${attributes.id}`,
        style: bgColorStyle
    });

    const layout1firstColumnStyle = {};
    if (firstColumnWidth) {
        layout1firstColumnStyle.flexBasis = firstColumnWidth;
    }

    const layout1secondColumnStyle = {};
    if (secondColumnWidth) {
        layout1secondColumnStyle.flexBasis = secondColumnWidth;
    }

    return (
        <div {...blockProps}>
            <div className="megamenu__content-body is-visible">
                <div className="megamenu-content-block">
                    {layout === 'layout1' && (
                        <>
                            {contentBlocks.map((block, index) => (

                                <div className="layout-1 megamenu__content-body--wrapper">
                                    {/* <div className="megamenu__content-body-column1">
                                        <RichText.Content
                                            tagName="h3"
                                            value={block.menutitle}
                                            className="megamenu-child__title"
                                        />
                                    </div> */}
                                    <div className="megamenu__content-body-column1" style={layout1firstColumnStyle}>
                                        {/* <RichText.Content
                                            tagName="h4"
                                            value={block.title}
                                        /> */}
                                        <ul className="menu-links__row">
                                            {block.menuItems && Array.isArray(block.menuItems) && block.menuItems.map((item, itemIndex) => (
                                                <li key={itemIndex} className="menu-links__item" data-attr-id={`menu-item-${itemIndex}`} style={menuTextColorStyle}>
                                                    <RichText.Content
                                                        tagName="span"
                                                        value={item.linkURL}
                                                    />
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="megamenu__content-body-column2" style={layout1secondColumnStyle}>
                                        <div className="submenu-item-wrapper">
                                            {block.menuItems && Array.isArray(block.menuItems) && block.menuItems.map((item, itemIndex) => {
                                                const hasImageWithLink = item.images?.some(image => image.displayOption === 'imageWithLink');

                                                return (
                                                    <div
                                                        key={itemIndex}
                                                        className={`submenu-item ${hasImageWithLink ? ' submenu-item-images-with-link' : 'submenu-item-images'}`}
                                                        data-attr-id={`submenu-item-${itemIndex}`}
                                                    >
                                                        {item.images && Array.isArray(item.images) && (
                                                            <>
                                                                {/* Div containing all images */}
                                                                <div className="images-container">
                                                                    {item.images.map((image, imageIndex) => (
                                                                        image.imageURL && (
                                                                            <img
                                                                                key={`image-${imageIndex}`}
                                                                                src={image.imageURL}
                                                                                alt={`Image ${imageIndex + 1}`}
                                                                                className={`link-image ${imageIndex === 0 ? 'active' : 'hidden'}`} // Default active image
                                                                                data-image-index={imageIndex}
                                                                                width={image.imageWidth}
                                                                                height={image.imageHeight}
                                                                            />
                                                                        )
                                                                    ))}
                                                                </div>

                                                                {/* Conditionally render the text-container if there's a link */}
                                                                {hasImageWithLink && (
                                                                    <div className="text-container">
                                                                        {item.images.map((image, imageIndex) => (
                                                                            image.displayOption === 'imageWithLink' && (
                                                                                <RichText.Content
                                                                                    key={`link-${imageIndex}`}
                                                                                    tagName="span"
                                                                                    className={`text-item ${imageIndex === 0 ? 'active' : 'hidden'}`} // Default active text item
                                                                                    data-image-index={imageIndex}
                                                                                    value={image.linkURL}
                                                                                    style={childMenuTextStyle}
                                                                                />
                                                                            )
                                                                        ))}
                                                                    </div>
                                                                )}
                                                            </>
                                                        )}
                                                    </div>
                                                );
                                            })}

                                        </div>
                                    </div>
                                </div>
                            ))}
                        </>

                    )}
                    {layout === 'layout2' && (
                        <div className="layout-2 megamenu__content-body--wrapper">

                            {sections.map((section) => (
                                <>
                                    {/* Column 1 */}
                                    <div className="column1 megamenu__content-body-column1">
                                        <ul className='layout-2-menu__links-wrapper'>
                                            {section.column1Items.map((item) => (
                                                <li key={item.id} data-id={item.id} style={menuTextColorStyle} className='layout-2-menu__links'>
                                                    <RichText.Content tagName="span" value={item.title} />
                                                    <div className='informative-title-wrapper'>
                                                    {item.informativeTexts &&
                                                        item.informativeTexts.map((informativeText, infoIndex) => (
                                                            <>
                                                                <RichText.Content
                                                                    key={infoIndex}
                                                                    tagName="span"
                                                                    value={informativeText}
                                                                />
                                                                {infoIndex < item.informativeTexts.length - 1 && (
                                                                    <span className="info-dot-separator"></span>
                                                                )}
                                                            </>
                                                        ))}
                                                    </div>
                                                    {/* <RichText.Content tagName="p" value={item.informativeText} /> */}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Column 2 */}
                                    <div className="column2 megamenu__content-body-column2">
                                       
                                        <ul className='layout-2-menu__content-wrapper'>
                                            {section.column2Items.map((item) => (
                                                <li key={item.id} data-id={item.id}>
                                                     <RichText.Content
                                                        tagName="span"
                                                        value={section.projectTitle}
                                                        className='proj-informative-title'
                                                        style={projectInfoTextStyle}
                                                    />
                                                    <div className="images-container">

                                                        {item.subItems.map((subItem) => (
                                                            <img
                                                                key={subItem.id}
                                                                src={subItem.imgURL}
                                                                alt={subItem.imgAlt || ''}
                                                                height={subItem.imgHeight}
                                                                width={subItem.imgWidth}
                                                                data-subitem-id={`1-${subItem.id}`}
                                                                className="hidden" // Default hidden
                                                            />
                                                        ))}

                                                    </div>
                                                    <div className="text-container">

                                                        {item.subItems.map((subItem) => (
                                                            <div
                                                                key={subItem.id}
                                                                className="text-item"
                                                                data-subitem-id={`1-${subItem.id}`}
                                                            >
                                                                <RichText.Content
                                                                    tagName="a"
                                                                    href={subItem.linkURL}
                                                                    value={subItem.linkURL}
                                                                    style={childMenuTextStyle}
                                                                />
                                                            </div>
                                                        ))}

                                                    </div>
                                                </li>
                                            ))}
                                        </ul>

                                    </div>
                                </>
                            ))}

                        </div>
                    )}
                    {layout === 'layout3' && (
                        <div className="layout-3 megamenu__content-body--wrapper">
                            <ul className="megamenu__content-singlemenu-link">
                                {singleMenu.map((item, itemIndex) => (
                                    <li key={itemIndex} className="menu-links__item" style={menuTextColorStyle}>
                                        <RichText.Content
                                            tagName="a"
                                            value={item.menuTitle}
                                        />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
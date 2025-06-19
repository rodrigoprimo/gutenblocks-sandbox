import { __ } from '@wordpress/i18n';
import './editor.scss';

import {
    RichText,
    InnerBlocks,
    useBlockProps,
    InspectorControls,
	PanelColorSettings
} from '@wordpress/block-editor';

import {
    PanelBody, Tooltip, SelectControl
} from '@wordpress/components';

import { Fragment, useEffect, useState } from '@wordpress/element';

import clsx from 'clsx';
import { createBlock } from '@wordpress/blocks';
const { getBlock, moveBlockToPosition } = wp.data.select("core/block-editor");
const { insertBlock } = wp.data.dispatch("core/block-editor");
import times from "lodash/times";
import memoize from "memize";

export default function Edit({ attributes, setAttributes, className, clientId }) {

    const {
        blockID,
        tabs,
        tabsCount,
        selectedTab = 0,
		bgColor
    } = attributes;


    if (!blockID) {
        setAttributes({ blockID: `block-${clientId}` });
    }

	const bgColorStyle = {};
	if (bgColor) {
		bgColorStyle.backgroundColor = bgColor;
	}

    const classes = clsx(
        className,
        'megamenu'
    );

    const tabNavUlClasses = clsx(
        'megamenu__items u-reset-list',
    );

    const blockProps = useBlockProps({
        className: classes,

    });

    useEffect(() => {
        if (clientId && 0 === tabs.length) {
            addTab();
        }
    }, [clientId]);

    const makeid = (length) => {
        var result = '';
        var characters = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        var charactersLength = 20;
        for (var i = 0; i < length; i++) {
            result += characters.charAt(
                Math.floor(Math.random() * charactersLength)
            );
        }
        return result;
    }
    const removeTab = (e, index) => {
        if (confirm(__("Are you sure want to delete this item?", 'great-day-improvements'))) {
            e.preventDefault();
            var childNodes = document.querySelector(
                `.megamenu__body[data-block-id="${blockID}"] .block-editor-block-list__layout`
            ).children;

            var currentNode = childNodes[index];
            if (currentNode) {
                const CurrentClientId = currentNode.getAttribute("data-block");
                wp.data.dispatch('core/block-editor').removeBlocks(CurrentClientId);
            }

            let tempTabs = [...tabs];

            for (let i = index + 1; i < tempTabs.length; i++) {
                const node = childNodes[i];
                if (node) {
                    const clientId = node.getAttribute("data-block");

                    const sourceRoot = wp.data.select("core/block-editor").getBlockRootClientId(clientId);
                    const destRoot = sourceRoot;
                    const destinationBlockIndex = i;

                    wp.data.dispatch("core/block-editor").moveBlockToPosition(
                        clientId,
                        sourceRoot,
                        destRoot,
                        destinationBlockIndex
                    );

                    wp.data.dispatch('core/block-editor').updateBlockAttributes(clientId, { id: i });
                }
            }

            tempTabs.splice(index, 1);
            setAttributes({ tabs: tempTabs });
        }
    }

    const insertTab = (newBlock) => {
        const block = getBlock(clientId);
        insertBlock(newBlock, parseInt(block.innerBlocks.length), clientId);
    }

    // const insertTab = (newBlock, index) => {
    //     const block = wp.data.select("core/block-editor").getBlock(clientId);
    //     insertBlock(newBlock, index !== undefined ? index : block.innerBlocks.length, clientId);
    // };

    const moveItem = (oldIndex, newIndex, moveType) => {

        var childNodes = document.querySelector(
            `.megamenu__body[data-block-id="${blockID}"] .block-editor-block-list__layout`
        ).children;
        var oldNode = childNodes[oldIndex];
        var newNode = childNodes[newIndex];
        let oldClientId, newClientId;
        if (oldNode) {
            oldClientId = oldNode.getAttribute("data-block");
        }
        if (newNode) {
            newClientId = newNode.getAttribute("data-block");
        }

        const sourceRoot = wp.data
            .select("core/block-editor")
            .getBlockRootClientId(oldClientId);
        const destRoot = wp.data
            .select("core/block-editor")
            .getBlockRootClientId(newClientId);
        const sourceBlockIndex = wp.data
            .select("core/block-editor")
            .getBlockIndex(oldClientId, sourceRoot);
        let destinationBlockIndex = wp.data
            .select("core/block-editor")
            .getBlockIndex(newClientId, destRoot);
        if (sourceBlockIndex < destinationBlockIndex && sourceRoot === destRoot) {
            destinationBlockIndex -= 1;
        }
        wp.data
            .dispatch("core/block-editor")
            .moveBlockToPosition(
                oldClientId,
                sourceRoot,
                destRoot,
                destinationBlockIndex
            );
        wp.data
            .dispatch('core/block-editor')
            .updateBlockAttributes(oldClientId, { id: newIndex + 1 });
        wp.data
            .dispatch('core/block-editor')
            .updateBlockAttributes(newClientId, { id: oldIndex + 1 });

        if ('left' === moveType) {
            wp.data
                .dispatch("core/block-editor")
                .moveBlockToPosition(
                    oldClientId,
                    sourceRoot,
                    destRoot,
                    destinationBlockIndex
                );
        } else {
            wp.data
                .dispatch("core/block-editor")
                .moveBlockToPosition(
                    newClientId,
                    destRoot,
                    sourceRoot,
                    sourceBlockIndex
                );
        }
        let arrayCopy = [...tabs];

        arrayCopy[oldIndex] = tabs[newIndex];
        arrayCopy[newIndex] = tabs[oldIndex];

        setAttributes({
            tabs: arrayCopy,
        });
    }

    const updateTab = (contentSrc, data, index) => {
        let tempTabs = [...tabs];
        if (contentSrc === "tabTitle") {
            tempTabs[index].tabTitle = data;
        }
        if (contentSrc === "tabContent") {
            tempTabs[index].tabContent = data;
        }
        setAttributes({ tabs: tempTabs });
    };

    const addTab = () => {
        let tempTabs = [...tabs];
        let tabsCount = tempTabs.length;
        let newtabId = makeid(10);
        tempTabs.push({ tabId: newtabId, tabTitle: __('Menu ', 'great-day-improvements') + (tabsCount + 1), tabContent: '' });
        setAttributes({ tabs: tempTabs });
        const newBlock = createBlock('great-day-improvements/megamenu-items-inner', {
            id: tabsCount + 1,
            tabattr: true,
            parentBlockId: blockID
        });
        setAttributes({ tabsCount: tabsCount + 1 });
        insertTab(newBlock);
        if (tempTabs.length > 1) {
            setAttributes({ selectedTab: tempTabs.length - 1 });
        }

    };

    const ALLOWED_BLOCKS = ["great-day-improvements/megamenu-items-inner"];

    const getPanesTemplate = memoize((columns) => {
        return times(columns, (n) => ['great-day-improvements/megamenu-items-inner', { id: n + 1, parentBlockId: blockID }]);
    });

    return (
        <Fragment>
            <InspectorControls>
					<PanelColorSettings 
						title={__('Reset Colors', 'great-day-improvements')}
						colorSettings={[
							{
								label: __('Background Color', 'great-day-improvements'),
								value: bgColor,
								onChange: (value) => {
									setAttributes({ bgColor: value });
								}
							},
							// {
							// 	label: __('Menu Text Color', 'great-day-improvements'),
							// 	value: menuTextColor,
							// 	onChange: (value) => {
							// 		setAttributes({ menuTextColor: value });
							// 	}
							// },
						]}
					/>
            </InspectorControls>
            <div {...blockProps}>
                <div className={`megamenu__head`}>
                    <div className="megamenu__wrap">
                        <div className="container">
                            <ul className={tabNavUlClasses}>
                                {attributes.tabs.map((tab, index) => (
                                    <li key={`megamenu-${index}`}
                                        className={index === selectedTab ? `show-items-hover-wrap megamenu__item active` : `show-items-hover-wrap megamenu__item`}
                                        onClick={() => {
                                            setAttributes({ selectedTab: index })
                                        }}
                                    >
                                        <div className="item-action-wrap show-items-hover small-icons">
                                            {0 < index && (
                                                <Tooltip text={__('Move Left', 'great-day-improvements')}>
                                                    <div className='move-item'>
                                                        <i
                                                            className="dashicons dashicons-arrow-left-alt2 move-position move-left"
                                                            onClick={() => moveItem(index, index - 1, "left")}
                                                        ></i>
                                                    </div>
                                                </Tooltip>
                                            )}
                                            {index + 1 < attributes.tabs.length && (
                                                <Tooltip text={__('Move Right', 'great-day-improvements')}>
                                                    <div className='move-item'>
                                                        <i
                                                            className="dashicons dashicons-arrow-right-alt2 move-position move-right"
                                                            onClick={() => moveItem(index, index + 1, "right")}
                                                        ></i>
                                                    </div>
                                                </Tooltip>
                                            )}
                                            <Tooltip text={__('Remove Menu', 'great-day-improvements')}>
                                                <i
                                                    onClick={(e) => removeTab(e, index)}
                                                    className="dashicons dashicons-no-alt remove-item"
                                                ></i>
                                            </Tooltip>
                                        </div>
                                        <RichText
                                            tagName="span"
                                            value={tab.tabTitle}
                                            data-href={"#megamenu-" + `${blockID}-${index + 1}`}
                                            onChange={(tabTitle) =>
                                                updateTab('tabTitle', tabTitle, index)
                                            }
                                            placeholder={__("Menu Link", "great-day-improvements")}
                                            className={`megamenu__link_color`}
                                        />
                                    </li>
                                ))}
                                <li className="add-item-wrap small-icon">
                                    <Tooltip text={__('Add New Menu Link', 'great-day-improvements')}>
                                        <i
                                            className="dashicons dashicons-plus add-new-item"
                                            onClick={addTab}
                                        ></i>
                                    </Tooltip>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="megamenu__body" data-block-id={blockID} >
                    <div className="megamenu__body-container" style={bgColorStyle}>
                        <InnerBlocks
                            template={getPanesTemplate(attributes.tabsCount)}
                            templateLock={false}
                            allowedBlocks={ALLOWED_BLOCKS}
                            renderAppender={false}
                        />
                    </div>
                </div>
            </div>
        </Fragment>
    );
}
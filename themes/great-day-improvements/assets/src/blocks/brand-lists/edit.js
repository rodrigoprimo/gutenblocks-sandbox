import { __ } from '@wordpress/i18n';
import { useBlockProps, InspectorControls, PanelColorSettings } from '@wordpress/block-editor';
import { PanelBody, ToggleControl, Tooltip } from '@wordpress/components';
import { Fragment, useEffect, useState } from '@wordpress/element';
import ServerSideRender from '@wordpress/server-side-render';
import apiFetch from '@wordpress/api-fetch'; // Import apiFetch
import './editor.scss';

export default function Edit({ attributes, setAttributes }) {
    const blockProps = useBlockProps();
    const { 
        blockID, 
        brands,
        backgroundColor,
        linkTarget,
        autoPlay,
        arrowVisibility,
    } = attributes;
    const [removedBrandIds, setRemovedBrandIds] = useState([]);

    // Fetch brand data from the API using apiFetch
    useEffect(() => {
        const fetchBrands = async () => {
            try {
                const data = await apiFetch({ path: '/gdi/v1/brands' });
    
                // Create a map of fetched brand data for easy comparison
                const fetchedBrandMap = new Map(data.map(brand => [brand.brand_id, brand]));
    
                // Create a new array to hold updated brands, excluding removed brands
                const updatedBrands = [...brands.filter(brand => !removedBrandIds.includes(brand.brand_id))];
    
                // Add new brands that are not already in the updatedBrands array
                data.forEach(fetchedBrand => {
                    const existingBrand = updatedBrands.find(brand => brand.brand_id === fetchedBrand.brand_id);
                    if (!existingBrand && !removedBrandIds.includes(fetchedBrand.brand_id)) {
                        updatedBrands.push(fetchedBrand); // Add new brand
                    } else if (existingBrand) {
                        // Update existing brand's details if needed
                        existingBrand.brand_url = fetchedBrand.brand_url;
                        existingBrand.brand_logo = fetchedBrand.brand_logo;
                    }
                });
    
                // Update the brands only if there are changes
                if (updatedBrands.length !== brands.length || 
                    updatedBrands.some((brand, index) => 
                        brand.brand_url !== brands[index]?.brand_url || 
                        brand.brand_logo !== brands[index]?.brand_logo)) {
                    setAttributes({ brands: updatedBrands });
                }
            } catch (error) {
                console.error('Error fetching brands:', error);
            }
        };
    
        fetchBrands();
    }, [brands, removedBrandIds]);
    
    const removeBrand = (index) => {
        // Confirm before removing the brand
        const confirmRemoval = window.confirm(__('Are you sure you want to remove this brand?', 'gdi'));
        if (confirmRemoval) {
            const brandToRemove = brands[index];
            if (brandToRemove) {
                // Add the removed brand ID to the removedBrandIds array
                setRemovedBrandIds(prev => [...prev, brandToRemove.brand_id]);
    
                // Remove the brand from the displayed brands
                const newBrands = brands.filter((_, i) => i !== index);
                setAttributes({ brands: newBrands });
            }
        }
    };

    const moveBrand = (index, direction) => {
        const newBrands = [...brands]; // Create a copy of the brands array
        const targetIndex = direction === 'left' ? index - 1 : index + 1;

        // Check if the target index is valid
        if (targetIndex >= 0 && targetIndex < newBrands.length) {
            // Swap the brands
            [newBrands[index], newBrands[targetIndex]] = [newBrands[targetIndex], newBrands[index]];
            // Update attributes immediately to reflect changes in the editor
            setAttributes({ brands: newBrands });
        }
    };

    return (
        <Fragment>
            <InspectorControls>
                <div className="great-day-improvements-block-sidebar">
                    <PanelBody
                        title={__('General Settings', 'great-day-improvements')}
                        initialOpen={true}
                    >
                        <ToggleControl
                            label={__('Link Open in New Tab', 'great-day-improvements')}
                            checked={linkTarget}
                            onChange={(value) =>
                                setAttributes({ linkTarget: value })
                            }
                        />
                    </PanelBody>
                    <PanelBody
                        title={__('Slider Settings', 'great-day-improvements')}
                    >
                        <ToggleControl
                            label={__('AutoPlay', 'great-day-improvements')}
                            checked={autoPlay}
 onChange={(value) =>
                                setAttributes({ autoPlay: value })
                            }
                        />
                        <ToggleControl
                            label={__('Arrows Visibility', 'great-day-improvements')}
                            checked={arrowVisibility}
                            onChange={(value) =>
                                setAttributes({ arrowVisibility: value })
                            }
                        />
                    </PanelBody>
                </div>
            </InspectorControls>
            <InspectorControls group="styles">
                <div className="great-day-improvements-block-sidebar">
                    <PanelColorSettings
                        title={__('Color Settings', 'great-day-improvements')}
                        colorSettings={[
                            {
                                value: backgroundColor,
                                onChange: (value) => {
                                    setAttributes({ backgroundColor: value });
                                },
                                label: __('Background Color', 'great-day-improvements'),
                            }
                        ]}
                        initialOpen={true}
                    />
                </div>
            </InspectorControls>
            <div {...blockProps} className="header-top"> {/* Added header-top class here */}
                <div className="container">
                    <div className="header-top-brands-list__inner">
                        <div className="header-top-brands-list__media">
                            {brands.length > 0 ? (
                                brands.map((brand, index) => (
                                    <div key={brand.brand_id} className="header-top-brands-list__item show-items-hover-wrap">
                                        {brand.brand_logo && (
                                            <a href={brand.brand_url} target="_blank" rel="noopener noreferrer">
                                                <img src={brand.brand_logo} alt={brand.brand_name || 'Brand Logo'} />
                                            </a>
                                        )}
                                        <div className="item-action-wrap pos-abs show-items-hover small-icons">
                                            <div className="move-item">
                                                <Tooltip
                                                    text={__( 'Move left', 'great-day-improvements' )}
                                                >
                                                    <span className="dashicons dashicons-arrow-left-alt move-left"
                                                        onClick={() => moveBrand(index, 'left')} 
                                                        disabled={index === 0}
                                                        role="button"
                                                        tabIndex={0}
                                                        aria-label="Move item left"
                                                    ></span>
                                                </Tooltip>
                                                <Tooltip
                                                    text={__('Move right', 'great-day-improvements' )}
                                                >
                                                    <span
                                                        className="dashicons dashicons-arrow-right-alt move-right"
                                                        role="button"
                                                        tabIndex="0"
                                                        onClick={() => moveBrand(index, 'right')} 
                                                        disabled={index === brands.length - 1}
                                                        aria-label="Move item right"
                                                    ></span>
                                                </Tooltip>
                                            </div>
                                            <Tooltip
                                                text={__( 'Remove Item', 'great-day-improvements' )}
                                            >
                                                <i
                                                    className="remove-item dashicons dashicons-no-alt remove-brand"
                                                    role="button"
                                                    tabIndex="0"
                                                    onClick={() => removeBrand(index)}
                                                ></i>
                                            </Tooltip>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p>{__('No brands found.', 'gdi')}</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Render server-side output */}
                <ServerSideRender
                    block="great-day-improvements/brand-lists" 
                    attributes={{
                        blockID,
                        brands
                    }}
                />
            </div>
        </Fragment>
    );
}
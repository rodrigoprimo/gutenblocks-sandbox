// Utility functions
function isMobileDevice() {
    return window.innerWidth < 992;
}

let closeSubmenuTimeout;

function toggleClass(element, className) {
    element.classList.toggle(className);
}

function addClass(element, className) {
    element.classList.add(className);
}

function removeClass(element, className) {
    element.classList.remove(className);
}


// Sticky Header on page scroll
function updateStickyHeader() {
    var header = document.querySelector('.site--header');
    var headerTop = document.querySelector('.site--top-header');

    // Dynamically calculate heights
    var headerHeight = headerTop.offsetHeight - 50;

    if (window.scrollY >= headerHeight && window.scrollY > 0) {
        header.classList.add('fixed-header');
        topSubmenu(); // Ensure submenu adjustments
    } else {
        header.classList.remove('fixed-header');
        topSubmenu();
    }
}

function setHeaderTopHeightVariable() {
    const headerTop = document.querySelector('.header-top');

    // Check if headerTop exists
    if (headerTop) {
        const headerTopHeight = headerTop.offsetHeight;

        // Set a CSS variable on the document's root
        document.documentElement.style.setProperty('--header-top-height', `${headerTopHeight}px`);
    }
}

function bottomHeaderPosition() {
    const bottomHeader = document.querySelector('.site--bottom-header');
    const fixedHeaderTop = document.querySelector('.header-top.fixed-header-top');
    const fixedHeaderBottom = document.querySelector('.site--bottom-header.fixed-header-bottom');
    const headerTop = document.querySelector('.header-top');
    const adminBar = document.getElementById('wpadminbar');
    const body = document.querySelector('body');

    let totalHeaderHeight = 0;

    const megaMenuNav = document.querySelector('.mega-menu__navigation');
    const siteBottomHeader = document.querySelector('.site--bottom-header');

    if (fixedHeaderTop) {
        if (fixedHeaderTop) {
            totalHeaderHeight += headerTop.offsetHeight;
            
        }
    }

    if (megaMenuNav && megaMenuNav.classList.contains('fixed-header')) {
        siteBottomHeader?.classList.add('fixed-header-bottom');
        totalHeaderHeight += siteBottomHeader?.offsetHeight || 0;
    }
    


    // Check if bottomHeader exists
    if (!bottomHeader) {
        return;
    }

    // Calculate admin bar height if it exists
    const adminBarHeight = adminBar ? adminBar.offsetHeight : 0;

    // If no fixed-header-top and no fixed-header-bottom, no need to calculate top
    if (!fixedHeaderTop && !fixedHeaderBottom) {
        return;
    }

    // Scroll listener to adjust the bottom header position
    window.addEventListener('scroll', () => {
        // Get the headerTop height
        const headerTopHeight = fixedHeaderTop
            ? fixedHeaderTop.offsetHeight
            : headerTop
            ? headerTop.offsetHeight
            : 0;

        // Check if the headerTop is scrolled out of view
        const headerTopRect = headerTop.getBoundingClientRect();
        const isHeaderScrolledOut = headerTopRect.bottom <= (fixedHeaderTop ? 0 : adminBarHeight);

        if (isHeaderScrolledOut) {
            // Header is scrolled out, set bottom header top position
            bottomHeader.style.top = fixedHeaderTop
                ? '0px'
                : `${adminBarHeight}px`;
        } else {
            // Header is visible, position the bottom header accordingly
            if(fixedHeaderBottom) {
                bottomHeader.style.top = fixedHeaderTop && bottomHeader
                ? `${initialHeaderTopHeight + adminBarHeight }px`
                : `${initialHeaderTopHeight }px`;
            }
            // bottomHeader.style.top = fixedHeaderTop
            //     ? `${headerTopHeight + adminBarHeight}px`
            //     : `${headerTopHeight + adminBarHeight}px`;
        }
    });

    // Initial position calculation
    const initialHeaderTopHeight = fixedHeaderTop
        ? fixedHeaderTop.offsetHeight
        : headerTop
        ? headerTop.offsetHeight
        : 0;

    
    if(fixedHeaderBottom) {
        bottomHeader.style.top = fixedHeaderTop && bottomHeader
        ? `${initialHeaderTopHeight + adminBarHeight }px`
        : `${initialHeaderTopHeight }px`;
    }
    
    if(!isMobileDevice()) {
        body.style.paddingTop = `${totalHeaderHeight}px`;
    }


        
}


// Call the function when the DOM is ready
document.addEventListener('DOMContentLoaded', bottomHeaderPosition);


// Trigger on scroll
window.addEventListener("scroll", function () {
    updateStickyHeader();
} );

// Trigger on load to handle initial position
document.addEventListener("DOMContentLoaded", updateStickyHeader);

// Initialize event listeners
function initializeEventListeners() {
    // Remove existing listeners by replacing elements with clones
    document.querySelectorAll('.megamenu__wrap ul.megamenu__items > li > span, .megamenu .megamenu__content .menu-links__item > span, .megamenu .layout-2 .layout-2-menu__links > span').forEach(span => {
        const clone = span.cloneNode(true);
        span.parentNode.replaceChild(clone, span);
    });
    if (isMobileDevice()) {
        setupMobileListeners();
    } else {
        adjustMenuSpaceBelow();
        setupDesktopListeners();
       
    }
}

function setupMobileListeners() {
    document.addEventListener('click', handleMobileClick);
}

document.addEventListener('DOMContentLoaded', function () {
    bottomHeaderPosition();
    handleResponsiveMegaMenu();
    rearrangeTabs();
    topSubmenu();
    setHeaderTopHeightVariable();
    
});

window.addEventListener('resize', function () {
    rearrangeTabs();
    handleResponsiveMegaMenu();
    topSubmenu();
    adjustMenuSpaceBelow();
    bottomHeaderPosition();
    setHeaderTopHeightVariable();
    

    if (isMobileDevice()) {
        document.querySelectorAll('.megamenu__item, .menu-links__item, .layout-2-menu__links').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelectorAll('.submenu-container').forEach(submenu => {
            submenu.style.display = 'none';
        });
        document.querySelectorAll('.megamenu__items').forEach(ul => {
            ul.classList.remove('submenuitem-active', 'has-inner-submenu-active', 'inner-submenuitem-active');
        });
    }
   
});


// Responsive Mega Menu
function handleResponsiveMegaMenu() {
    if (isMobileDevice()) {
        if (!document.querySelector('.hamburger-icon')) {
        const megaMenuRightCol = document.querySelector('.gdi-header .gdi-schedule-btn');

            // Create and append hamburger icon if not present
            if (megaMenuRightCol && !megaMenuRightCol.querySelector('.hamburger-icon')) {
                const hamburgerSpan = document.createElement('span');
                hamburgerSpan.classList.add('hamburger-icon');
                const parent = megaMenuRightCol.parentNode;
                if (parent) {
                    parent.appendChild(hamburgerSpan); // Adds it as the last child of the parent
                }

                hamburgerSpan.addEventListener('click', function () {
                    addClass(document.querySelector('.gdi-header'), 'menu-open');
                    addClass(document.querySelector('body'), 'menu-toggled');
                    addClass(document.querySelector('html'), 'menu-toggled');
                    topSubmenu();
                });
            }
        }  
        // Create and append close icon if not present
        if (!document.querySelector('.menu-close-icon')) {
            const closeSpan = document.createElement('span');
            closeSpan.classList.add('menu-close-icon');
            const megaMenuRightCol = document.querySelector('.gdi-header .gdi-schedule-btn');
            if (megaMenuRightCol) {
                const parent = megaMenuRightCol.parentNode;

                if (parent) {
                    parent.appendChild(closeSpan); // Adds it as the last child of the parent
                }
               
            }

            closeSpan.addEventListener('click', function () {
                removeClass(document.querySelector('.gdi-header'), 'menu-open');
                removeClass(document.querySelector('body'), 'menu-toggled');
                removeClass(document.querySelector('html'), 'menu-toggled');
            });
        }

    
    }
}


function topSubmenu() {
    var header = document.querySelector('.gdi-header');
    var topHeader = document.querySelector('.site--top-header');
    var submenu = document.querySelector('.gdi-header .megamenu .megamenu__body');

    if (header && submenu) {
        submenu.style.top = header.offsetHeight + 'px';
    }

    if (isMobileDevice()) {
        var mobileHeader = document.querySelector('.gdi-header .gdi-header-main');
        var mobileSubmenu = document.querySelector('.gdi-header-main .megamenu');
        var mobileHeaderTop = document.querySelector('.header-top ')
        if (mobileHeader && mobileSubmenu && mobileHeaderTop ) {
            mobileSubmenu.style.top = ( mobileHeader.offsetHeight + topHeader.offsetHeight + mobileHeaderTop.offsetHeight ) + 'px';
            // Set height of the megamneu.
            const element = document.querySelector('.gdi-header .gdi-header-main.menu-open');
            if (element) {
                const topValue = element.getBoundingClientRect().top;
                document.documentElement.style.setProperty('--top-value', `${topValue}px`);
            }

        }
    }
}

// Rearrange tabs function for mobile
function rearrangeTabs() {
    var tabsContainers = document.querySelectorAll('.megamenu');

    tabsContainers.forEach(function (tabsContainer) {
        var tabContainers = tabsContainer.querySelectorAll("[id^='megamenu-block-']");

        if (isMobileDevice()) {
            tabContainers.forEach(function (tabDiv) {
                var tabId = tabDiv.getAttribute('id');
                var targetLink = tabsContainer.querySelector('span[data-href="#' + tabId + '"]');
                if (tabDiv && targetLink) {
                    tabDiv.parentNode.removeChild(tabDiv);
                    targetLink.parentNode.insertBefore(tabDiv, targetLink.nextSibling);
                }
            });
        } else {
            var containerDiv = tabsContainer.querySelector(".megamenu__body .megamenu__body-container");
            tabContainers.forEach(function (node) {
                containerDiv.appendChild(node);
            });
        }
    });

    // Layout 1 sub menu rearrangement
    const megamenuContainers = document.querySelectorAll('.layout-1.megamenu__content-body--wrapper');

    megamenuContainers.forEach((megamenuContainer) => {
        const menuItems = megamenuContainer.querySelectorAll('.menu-links__item');
        const submenuItems = megamenuContainer.querySelectorAll('.submenu-item-wrapper .submenu-item');

        if (isMobileDevice()) {
            menuItems.forEach((menuItem) => {
                const menuItemId = menuItem.getAttribute('data-attr-id');
                const matchingSubmenuItem = Array.from(submenuItems).find((submenuItem) => {
                    const submenuItemId = submenuItem.getAttribute('data-attr-id');
                    return submenuItemId && submenuItemId === menuItemId.replace('menu-item-', 'submenu-item-');
                });

                if (matchingSubmenuItem) {
                    const submenuContainer = document.createElement('div');
                    submenuContainer.classList.add('submenu-container');
                    submenuContainer.appendChild(matchingSubmenuItem);
                    menuItem.appendChild(submenuContainer);

                    // Process inner submenu items
                    const innerSubmenuItems = submenuContainer.querySelectorAll('.submenu-item-images-with-link');
                    innerSubmenuItems.forEach((submenuItem) => {
                        const imagesContainer = submenuItem.querySelector('.images-container');
                        const textContainer = submenuItem.querySelector('.text-container');

                        if (imagesContainer && textContainer) {
                            const images = Array.from(imagesContainer.querySelectorAll('img'));
                            const texts = Array.from(textContainer.querySelectorAll('.text-item'));

                            images.forEach((image) => {
                                const imageIndex = image.getAttribute('data-image-index');
                                const matchingText = texts.find((text) => text.getAttribute('data-image-index') === imageIndex);

                                if (matchingText) {
                                    const wrapperDiv = document.createElement('div');
                                    wrapperDiv.classList.add('image-text-wrapper');
                                    wrapperDiv.appendChild(image);
                                    wrapperDiv.appendChild(matchingText);
                                    imagesContainer.appendChild(wrapperDiv);
                                }
                            });

                            textContainer.remove();
                        }
                    });
                }
            });
        } else {
            // Revert to original structure
            const submenuWrapper = megamenuContainer.querySelector('.submenu-item-wrapper');
            const menuItems = megamenuContainer.querySelectorAll('.menu-links__item');
            const submenuItems = megamenuContainer.querySelectorAll('.submenu-item');

            // Remove dynamically added submenu-container
            const submenuContainers = megamenuContainer.querySelectorAll('.submenu-container');
            submenuContainers.forEach((container) => container.remove());

            // Move all menu items back to their original parent
            menuItems.forEach((menuItem) => {
                const menuLinksRow = megamenuContainer.querySelector('.megamenu__content-body-column1 .menu-links__row');
                if (menuLinksRow) {
                    menuLinksRow.appendChild(menuItem);
                }
            });

            // Move all submenu items back to their wrapper
            submenuItems.forEach((submenuItem) => {
                if (submenuWrapper && !submenuWrapper.contains(submenuItem)) {
                    submenuWrapper.appendChild(submenuItem);
                }
            });

            // Restore original layout of inner submenu items
            const innerSubmenuItems = megamenuContainer.querySelectorAll('.submenu-item-images-with-link');
            innerSubmenuItems.forEach((submenuItem) => {
                const imagesContainer = submenuItem.querySelector('.images-container');
                const imageWrappers = Array.from(imagesContainer.querySelectorAll('.image-text-wrapper'));

                imageWrappers.forEach((wrapper) => {
                    const image = wrapper.querySelector('img');
                    const text = wrapper.querySelector('.text-item');

                    if (image) imagesContainer.appendChild(image);
                    if (text) {
                        let textContainer = submenuItem.querySelector('.text-container');
                        if (!textContainer) {
                            textContainer = document.createElement('div');
                            textContainer.classList.add('text-container');
                            submenuItem.appendChild(textContainer);
                        }
                        textContainer.appendChild(text);
                    }

                    wrapper.remove();
                });
            });
        }
    });

    const layout2megamenuContainers = document.querySelectorAll('.layout-2.megamenu__content-body--wrapper');

    layout2megamenuContainers.forEach((layout2Container) => {
        const column1Items = layout2Container.querySelectorAll('.column1 .layout-2-menu__links-wrapper li');
        const column2Items = layout2Container.querySelectorAll('.column2 .layout-2-menu__content-wrapper li');
        
        if (isMobileDevice()) {
            column1Items.forEach((menuItem) => {
                const menuItemId = menuItem.getAttribute('data-id');
                const matchingSubmenuItem = Array.from(column2Items).find((submenuItem) => {
                    const submenuItemId = submenuItem.getAttribute('data-id');
                    return submenuItemId && submenuItemId === menuItemId;
                });
        
                if (matchingSubmenuItem) {
                    // Create and append submenu container
                    const submenuContainer = document.createElement('div');
                    submenuContainer.classList.add('submenu-container');
                    submenuContainer.appendChild(matchingSubmenuItem);
                    menuItem.appendChild(submenuContainer);
        
                    // Process inner submenu items (images + text)
                    const imagesContainer = matchingSubmenuItem.querySelector('.images-container');
                    const textContainer = matchingSubmenuItem.querySelector('.text-container');
        
                    if (imagesContainer && textContainer) {
                        const images = Array.from(imagesContainer.querySelectorAll('img'));
                        const texts = Array.from(textContainer.querySelectorAll('.text-item'));
        
                        images.forEach((image) => {
                            const imageSubItemId = image.getAttribute('data-subitem-id');
                            const matchingText = texts.find(
                                (text) => text.getAttribute('data-subitem-id') === imageSubItemId
                            );
        
                            if (matchingText) {
                                // Create a wrapper div for each image-text pair
                                const wrapperDiv = document.createElement('div');
                                wrapperDiv.classList.add('image-text-wrapper');
                                wrapperDiv.appendChild(image);
                                wrapperDiv.appendChild(matchingText);
                                imagesContainer.appendChild(wrapperDiv);
                            }
                        });
        
                        // Remove the original text container
                        textContainer.remove();
                    }
                }
            });
        } else {

        // Select the layout2 container and its column wrappers
        const column1Wrapper = layout2Container.querySelector('.column1 .layout-2-menu__links-wrapper');
        const column2Wrapper = layout2Container.querySelector('.column2 .layout-2-menu__content-wrapper');
        
        // Move all column1 items back to their original parent container
        column1Items.forEach((menuItem) => {
            // Check if the menuItem does not have the class 'layout-2-menu__links'
            if (!menuItem.classList.contains('layout-2-menu__links')) {
                const menuItemId = menuItem.getAttribute('data-id');
        
                // Find the corresponding item in column2 (if any)
                const column2Wrapper = layout2Container.querySelector('.column2 .layout-2-menu__content-wrapper');
                
                // If there's a column2Wrapper, move the menuItem to column2
                if (column2Wrapper && !column2Wrapper.contains(menuItem)) {
                    const imageTextWrappers = menuItem.querySelectorAll('.images-container .image-text-wrapper');

                    // Remove the existing images-container if it exists
                    const existingImagesContainer = menuItem.querySelector('.images-container');
                    if (existingImagesContainer) {
                        existingImagesContainer.remove();
                    }

                    // Remove the existing text-container if it exists
                    const existingTextContainer = menuItem.querySelector('.text-container');
                    if (existingTextContainer) {
                        existingTextContainer.remove();
                    }

                    // Create the images-container div
                    const imagesContainer = document.createElement('div');
                    imagesContainer.classList.add('images-container');

                    // Create the text-container div
                    const textContainer = document.createElement('div');
                    textContainer.classList.add('text-container');

                    // Append the new containers to the menu item
                    menuItem.appendChild(imagesContainer);
                    menuItem.appendChild(textContainer);

                    imageTextWrappers.forEach(wrapper => {
                        // Get the img and text-item from the wrapper
                        const img = wrapper.querySelector('img');
                        const textItem = wrapper.querySelector('.text-item');
                        
                        if (img && textItem) {
                            // Move the image to the images-container
                            imagesContainer.appendChild(img);
                    
                            // Move the text-item to the text-container
                            textContainer.appendChild(textItem);
                        }
                    });
                    column2Wrapper.appendChild(menuItem); // Move item to column2

                  
            
                }
            }
        
            // Remove dynamically added submenu-container for both cases
            const submenuContainer = menuItem.querySelector('.submenu-container');
            if (submenuContainer) submenuContainer.remove();
        });

    // Process column2 items to move and restructure them
    // column2Items.forEach((submenuItem) => {
    //     const imagesContainer = submenuItem.querySelector('.images-container');
    //     const textContainer = submenuItem.querySelector('.text-container');
        
    //     // Create the structure in column2 for images and text
    //     if (imagesContainer && textContainer) {
    //         const images = Array.from(imagesContainer.querySelectorAll('img'));
    //         const texts = Array.from(textContainer.querySelectorAll('.text-item'));
            
    //         // Clear the images and text containers in column2 to start fresh
    //         imagesContainer.innerHTML = '';
    //         textContainer.innerHTML = '';
            
    //         // Move images and text into the correct structure
    //         images.forEach((image) => {
    //             // Move image into images container
    //             imagesContainer.appendChild(image);
    //         });
            
    //         texts.forEach((text) => {
    //             // Move text into the text container
    //             textContainer.appendChild(text);
    //         });
    //     }
        
    //     // Move submenuItem to column2 if not already in column2Wrapper
    //     if (column2Wrapper && !column2Wrapper.contains(submenuItem)) {
    //         column2Wrapper.appendChild(submenuItem);
    //     }
    // });
        }
        
    });
}

function handleMobileClick(e) {
            if (e.target.matches('.megamenu ul.megamenu__items li.megamenu__item > span')) {
                if (isMobileDevice()) {
                    const clickedItem = e.target.closest('.megamenu__item');
                    clickedItem.classList.toggle('active');
                    e.target.parentNode.closest('ul.megamenu__items').classList.toggle('submenuitem-active');
        
                    const activeContent = clickedItem.querySelector('.megamenu__content');
                    const siblings = Array.from(clickedItem.parentNode.children).filter(item => item !== clickedItem);
        
                    // Hide the content of other menu items
                    siblings.forEach(sibling => {
                        sibling.classList.remove('active');
                        const siblingContent = sibling.querySelector('.megamenu__content');
                        if (siblingContent) siblingContent.style.display = 'none';
                    });
        
                    if (activeContent) {
                        activeContent.style.display = clickedItem.classList.contains('active') ? 'block' : 'none';
                    }
                }
            }
        
            // Inner Submenu Toogle for Layout 1
            if (e.target.matches('.megamenu .megamenu__content .megamenu__content-body-column1 .menu-links__item > span')) {
                if (isMobileDevice()) {
                    const clickedItem = e.target.closest('.menu-links__item');
                    clickedItem.classList.toggle('active');
                    e.target.parentNode.closest('ul.menu-links__row').classList.toggle('inner-submenuitem-active');
                    e.target.parentNode.closest('ul.megamenu__items').classList.toggle('has-inner-submenu-active');
        
                    const activeContent = clickedItem.querySelector('.submenu-container');
                    const siblings = Array.from(clickedItem.parentNode.children).filter(item => item !== clickedItem);
        
                    // Hide the content of other menu items
                    siblings.forEach(sibling => {
                        sibling.classList.remove('active');
                        const siblingContent = sibling.querySelector('.submenu-container');
                        if (siblingContent) siblingContent.style.display = 'none';
                    });
        
                    if (activeContent) {
                        activeContent.style.display = clickedItem.classList.contains('active') ? 'block' : 'none';
        
                        if (!clickedItem.classList.contains('active')) {
                            const imagesContainer = activeContent.querySelector('.images-container');
                            if (imagesContainer && jQuery(imagesContainer).hasClass('slick-initialized')) {
                                jQuery(imagesContainer).slick('unslick'); // Destroy the Slick slider
                            }
                        }
                    }
        
                    megamenuSliders();
                }
            }
        
            // Inner Submneu Toogle for Layout 2
            if (e.target.matches('.megamenu .layout-2 .megamenu__content-body-column1 .layout-2-menu__links > span')) {
                if (isMobileDevice()) {
                    const clickedItem = e.target.closest('.layout-2-menu__links');
                    clickedItem.classList.toggle('active');
                    e.target.parentNode.closest('ul.layout-2-menu__links-wrapper').classList.toggle('inner-submenuitem-active');
                    e.target.parentNode.closest('ul.megamenu__items').classList.toggle('has-inner-submenu-active');
        
                    const activeContent = clickedItem.querySelector('.submenu-container');
                    const siblings = Array.from(clickedItem.parentNode.children).filter(item => item !== clickedItem);
        
                    // Hide the content of other menu items
                    siblings.forEach(sibling => {
                        sibling.classList.remove('active');
                        const siblingContent = sibling.querySelector('.submenu-container');
                        if (siblingContent) siblingContent.style.display = 'none';
                    });
        
                    if (activeContent) {
                        activeContent.style.display = clickedItem.classList.contains('active') ? 'block' : 'none';
        
                        if (!clickedItem.classList.contains('active')) {
                            const imagesContainer = activeContent.querySelector('.images-container');
                            if (imagesContainer && jQuery(imagesContainer).hasClass('slick-initialized')) {
                                jQuery(imagesContainer).slick('unslick'); // Destroy the Slick slider
                            }
                        }
                    }
        
                   
        
                    megamenuSliders();
                }
            }
}

// Intialize Megamenu responsive sliders
function megamenuSliders() {
    // Layout 1 slider

    const layoutSelector = document.querySelectorAll('.megamenu-content-block .layout-1.megamenu__content-body--wrapper');

    if (isMobileDevice()) {
        if (layoutSelector) {
            const menus = document.querySelectorAll("ul.menu-links__row.inner-submenuitem-active");

    menus.forEach((menu) => {
        const activeItem = menu.querySelector("li.menu-links__item.active");

        if (activeItem) {
            // Check if li contains a `submenu-container` with `submenu-item-images-with-link`
            const submenuContainer = activeItem.querySelector(".submenu-container");
            const hasImageLink = submenuContainer?.querySelector(".submenu-item-images-with-link");

            if (submenuContainer && hasImageLink) {
                // Initialize Slick slider on the `.images-container` inside the `submenu-item-images-with-link`
                const imagesContainer = submenuContainer.querySelector(".images-container");

                if (imagesContainer) {
                    if(!jQuery(imagesContainer).hasClass('slick-initialized')){
                        jQuery(imagesContainer).slick({
                            slidesToShow: 1, 
                            slidesToScroll: 1,
                            infinite: true,
                            autoplay: false,
                            arrows: true,
                            dots: true,
                            adaptiveHeight: false
                        });
                    }
                }
            }
        }
    });

        }
    }


    // Layout 2 Slider
    const layout2Selector = document.querySelectorAll('.megamenu-content-block .layout-2.megamenu__content-body--wrapper');
    if (isMobileDevice()) {
        if (layout2Selector) {
            const menus = document.querySelectorAll("ul.layout-2-menu__links-wrapper.inner-submenuitem-active");

            menus.forEach((menu) => {
                const activeItem = menu.querySelector("li.layout-2-menu__links.active");

                if (activeItem) {
                    // Check if li contains a `submenu-container` with `submenu-item-images-with-link`
                    const submenuContainer = activeItem.querySelector(".submenu-container");
                    const hasImage = submenuContainer?.querySelector(".images-container");

                    if (submenuContainer && hasImage) {
                        // Initialize Slick slider on the `.images-container` inside the `submenu-item-images-with-link`
                        const imagesContainer = submenuContainer.querySelector(".images-container");
                        const images = imagesContainer.querySelectorAll('img');
                        if (images.length > 1) {
                            // Initialize Slick slider if more than 1 image is found

                            if(!jQuery(imagesContainer).hasClass('slick-initialized')){
                                jQuery(imagesContainer).slick({
                                    slidesToShow: 1,
                                    slidesToScroll: 1,
                                    infinite: true,
                                    autoplay: false,
                                    arrows: true,
                                    dots: true,
                                    adaptiveHeight: false
                                });
                            }
                           
                        }
                    }
                }
            });

        }
    }
}


function setupDesktopListeners() {
    const menuItems = document.querySelectorAll('.megamenu__wrap ul.megamenu__items > li > span');
    const megamenuBody = document.querySelector('.megamenu__body');

    let openSubmenuTimeout;
    let closeSubmenuTimeout;
    let submenuOpen = false;

    // General menu item hover logic
    menuItems.forEach(menuItemSpan => {
        menuItemSpan.addEventListener('mouseenter', function () {
            clearTimeout(closeSubmenuTimeout);
            clearTimeout(openSubmenuTimeout);

            menuItems.forEach(span => span.parentNode.classList.remove('active'));
            document.querySelectorAll('.submenu-active').forEach(activeSubmenu => activeSubmenu.classList.remove('submenu-active'));
            megamenuBody.classList.remove('visible-content');

            submenuOpen = true;
            const parentLi = menuItemSpan.parentNode;
            parentLi.classList.add('active');
            const target = menuItemSpan.getAttribute('data-href').substring(1);

            openSubmenuTimeout = setTimeout(function () {
                document.getElementById(target).classList.add('submenu-active');
                requestAnimationFrame(() => {
                    megamenuBody.classList.add('visible-content');
                });
            }, 50);

            handleSubchildPositioning(menuItemSpan);
        });

        menuItemSpan.addEventListener('mouseleave', function (event) {
            // Clear any open submenu timeout to prevent conflicts
            clearTimeout(openSubmenuTimeout);
            closeSubmenuTimeout = setTimeout(() => {
            const parentLi = menuItemSpan.parentNode;
            const related = event.relatedTarget;
            // Check if the mouse is outside the current menu item and the megamenu body
            if (
                (parentLi.contains(related))
            ) {
                // Remove active state from the current menu item
                parentLi.classList.remove('active');
    
                // Get the submenu target and remove its active state
                const target = menuItemSpan.getAttribute('data-href');
                if (target) {
                    const submenu = document.getElementById(target.substring(1));
                    submenu?.classList.remove('submenu-active');
                }
    
                // Remove visible state from the megamenu body
                megamenuBody.classList.remove('visible-content');
    
                // Reset submenu open state
                submenuOpen = false;
    
                // Reset subchild positioning
                resetSubchildPositioning();
            }
        }, 200); 
        });
        
    });

    if (megamenuBody) {
        megamenuBody.addEventListener('mouseenter', function () {
            clearTimeout(closeSubmenuTimeout);
            submenuOpen = true;
        });

        // megamenuBody.addEventListener('mouseleave', function () {
        //     submenuOpen = false;
        //     menuItems.forEach(span => span.parentNode.classList.remove('active'));
        //     megamenuBody.classList.remove('visible-content');
        //     document.querySelectorAll('.submenu-active').forEach(activeSubmenu => activeSubmenu.classList.remove('submenu-active'));
        //     resetSubchildPositioning();
        // });


        megamenuBody.addEventListener('mouseleave', function () {
          
    
            // Safely handle menuItems
            if (menuItems && menuItems.length) {
                menuItems.forEach(span => {
                    if (span && span.parentNode) {
                        span.parentNode.classList.remove('active');
                    }
                });
            }
    
            // Remove 'visible-content' class safely
            if (megamenuBody.classList.contains('visible-content')) {
                megamenuBody.classList.remove('visible-content');
            }
    
            const activeSubmenus = document.querySelectorAll('.submenu-active');
            if (activeSubmenus && activeSubmenus.length) {
                activeSubmenus.forEach(activeSubmenu => {
                    if (activeSubmenu) {
                        activeSubmenu.classList.remove('submenu-active');
                    }
                });
            }

            // menuItems.forEach(span => span.parentNode.classList.remove('active'));
            // document.querySelectorAll('.submenu-active').forEach(active => active.classList.remove('submenu-active'));
            // megamenuBody.classList.remove('visible-content');
    
            resetSubchildPositioning();
          
        });

      
        
    }

    // Layout 1 specific logic
    handleLayout1Interactivity();

    // Layout 2 specific logic
    handleLayout2Interactivity();
}

function handleSubchildPositioning(menuItemSpan) {
    const href = menuItemSpan.getAttribute('data-href');
    const targetDiv = document.querySelector(`${href}.single-sub-child`);

    if (targetDiv) {
        const rect = menuItemSpan.getBoundingClientRect();
        const leftPosition = rect.left;

        const parentMegamenuBody = targetDiv.closest('.megamenu__body');
        if (parentMegamenuBody) {
            parentMegamenuBody.classList.add('subchild-active');
            parentMegamenuBody.style.left = `${leftPosition}px`;
        }
    } else {
        resetSubchildPositioning();
    }
}

function resetSubchildPositioning() {
    const parentMegamenuBodies = document.querySelectorAll('.megamenu__body.subchild-active');
    parentMegamenuBodies.forEach(parent => {
        parent.style.left = '';
        parent.classList.remove('subchild-active');
    });
}

function handleLayout1Interactivity() {
    const layouts = document.querySelectorAll('.megamenu-content-block .layout-1');

    layouts.forEach(layout => {
        const menuItems = layout.querySelectorAll('.menu-links__item');
        const submenuItems = layout.querySelectorAll('.submenu-item');
        const submenuItemsWithLink = layout.querySelectorAll('.submenu-item-images-with-link');
        if (menuItems.length > 0) {
            const firstMenuItem = menuItems[0];
            const firstAttrId = firstMenuItem.getAttribute('data-attr-id');
            const firstSubmenuItem = layout.querySelector(`.submenu-item[data-attr-id="submenu-item-${firstAttrId.split('-')[2]}"]`);

            if (firstMenuItem && firstSubmenuItem) {
                firstMenuItem.classList.add('active');
                firstSubmenuItem.classList.add('active');
            }

            menuItems.forEach(item => {
                const attrId = item.getAttribute('data-attr-id');
                const submenuItem = layout.querySelector(`.submenu-item[data-attr-id="submenu-item-${attrId.split('-')[2]}"]`);

                if (!isMobileDevice()) {
                    item.addEventListener('mouseenter', function () {
                        menuItems.forEach(menuItem => menuItem.classList.remove('active'));
                        submenuItems.forEach(submenu => submenu.classList.remove('active'));
    
                        if (submenuItem) {
                            submenuItem.classList.add('active');
                            item.classList.add('active');
                        }
                    });
                }

            });
            
        }

        if (submenuItemsWithLink.length > 0) {
            // Add hover event listeners to text items
            const textItems = layout.querySelectorAll('.text-container .text-item');
        
            if (textItems.length > 0) {
                textItems.forEach(textItem => {
                    textItem.addEventListener('mouseenter', function () {
                        // Reset active classes for images and text
                        const parentContainer = this.closest('.submenu-item-images-with-link');
                        const images = parentContainer.querySelectorAll('.images-container img');
                        const targetIndex = this.getAttribute('data-image-index');
        
                        if (parentContainer) {
                            // Deactivate all images and text items in this container
                            images.forEach(img => img.classList.remove('active'));
                            parentContainer.querySelectorAll('.text-container .text-item').forEach(item => item.classList.remove('active'));
        
                            // Activate the current text item
                            this.classList.add('active');
        
                            // Activate the corresponding image
                            const targetImage = parentContainer.querySelector(`.images-container img[data-image-index="${targetIndex}"]`);
                            if (targetImage) {
                                targetImage.classList.add('active');
                            }
                        }
                    });
                });
            }
        }
        
    });
}

function handleLayout2Interactivity() {
    const layouts = document.querySelectorAll('.megamenu-content-block .layout-2');

    layouts.forEach(layout => {
        const firstColumnItems = layout.querySelectorAll('.column1 ul.layout-2-menu__links-wrapper > li');
        const secondColumnItems = layout.querySelectorAll('.column2 ul.layout-2-menu__content-wrapper > li');
        const textItems = layout.querySelectorAll('.column2 .text-container .text-item');
        const images = layout.querySelectorAll('.column2 .images-container img');

        if (firstColumnItems.length > 0 && secondColumnItems.length > 0) {
            const firstItem = firstColumnItems[0];
            const firstDataId = firstItem.getAttribute('data-id');

            firstItem.classList.add('active');
            const matchingSecondItem = layout.querySelector(`.column2 ul.layout-2-menu__content-wrapper > li[data-id="${firstDataId}"]`);
            if (matchingSecondItem) matchingSecondItem.classList.add('active');

            const firstImage = layout.querySelector(`.images-container img[data-subitem-id="1-${firstDataId}"]`);
            const firstTextItem = textItems[0];

            if (firstImage) firstImage.classList.add('active');
            if (firstTextItem) firstTextItem.classList.add('active');
        }

        firstColumnItems.forEach(firstItem => {
            if (!isMobileDevice()) {
                firstItem.addEventListener('mouseenter', () => {
                    const dataId = firstItem.getAttribute('data-id');

                    firstColumnItems.forEach(item => item.classList.remove('active'));
                    secondColumnItems.forEach(item => item.classList.remove('active'));
                    images.forEach(img => img.classList.remove('active'));

                    firstItem.classList.add('active');

                    const matchingSecondItem = layout.querySelector(`.column2 ul.layout-2-menu__content-wrapper > li[data-id="${dataId}"]`);
                    if (matchingSecondItem) {
                        matchingSecondItem.classList.add('active');
                        const siblingImages = matchingSecondItem.querySelectorAll(`.images-container img`);
                        siblingImages.forEach(img => img.classList.remove('active'));
                        const firstImage = matchingSecondItem.querySelector(`.images-container img:first-child`);
                        if (firstImage) firstImage.classList.add('active');
                    }
                });
            }
        });

        textItems.forEach(textItem => {
            textItem.addEventListener('mouseenter', () => {
                const dataId = textItem.getAttribute('data-subitem-id');

                images.forEach(img => img.classList.remove('active'));
                textItems.forEach(item => item.classList.remove('active'));

                const matchingImage = layout.querySelector(`.images-container img[data-subitem-id="${dataId}"]`);
                if (matchingImage) matchingImage.classList.add('active');
                textItem.classList.add('active');
            });
        });
    });
}

// Debounce function to optimize resize handling
function debounce(func, wait) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// Reinitialize event listeners on window resize
window.addEventListener('resize', debounce(() => {
    initializeEventListeners();
    if(!isMobileDevice()){
        document.querySelectorAll('.megamenu__content, .submenu-container').forEach(content => {
            content.style.display = '';  // Removes the inline style
        });
    }
   
}, 300));

// Initial setup on page load
document.addEventListener('DOMContentLoaded', function () {
    initializeEventListeners();
});

function adjustMenuSpaceBelow() {
    const lastListItem = document.querySelector('.site--bottom-header .megamenu__items li:last-child');
    const gdiheader = document.querySelector('.site--bottom-header.gdi-header');
    if (lastListItem && gdiheader) {
        const lastItemRect = lastListItem.getBoundingClientRect();
        const gdiheaderRect = gdiheader.getBoundingClientRect();

        // Calculate the space below the <li> to the community-menu div to adjust the height between li and submenu 
        const spaceBelow = gdiheaderRect.bottom - lastItemRect.bottom;

        // Set the CSS variable for the space below
        document.documentElement.style.setProperty('--menu-space-below', `${spaceBelow}px`);
    }
}

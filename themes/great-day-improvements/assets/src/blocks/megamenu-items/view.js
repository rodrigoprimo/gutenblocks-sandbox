/**
 * File maegamenu.js.
 *
 * Handles Mega menu items block.
 */
(function ($) {
    'use strict';

    $(document).ready(function () {
        jQuery('.megamenu').each(function () {
            let currentBlock = jQuery(this);
            // $(currentBlock).find('.megamenu__content').hide();
            // $(currentBlock).find('.megamenu__content').first().show();
            // $(currentBlock).find('.megamenu__item').first().addClass('active');

            // $(currentBlock).find('.megamenu__item span').on('mouseenter', function(e) {
            //     e.preventDefault();
            //     $(currentBlock).find('.megamenu__item').removeClass('active');
            //     $(currentBlock).find('.megamenu__content').hide();

            //     $(this).parent().addClass('active');
            //     const target = $(this).attr('data-href').substring(1);
            //     $('#' + target).show();
            // });


            //mouseleave event on the entire container except megamenu items
            $(currentBlock).find('.megamenu__item span').on('mouseleave', function(e) {
                // if (!$(e.target).closest('.megamenu__item').length) {
                //     $(currentBlock).find('.megamenu__item').removeClass('active');
                //     $(currentBlock).find('.megamenu__content').hide();
                // }
            });

        });

        // Get all the li elements of '.menu-links__row'
        $('.menu-links__row .menu-links__text').each(function () {
            // Check if the li contains an anchor tag and its href starts with '#'
            // if ($(this).find('a[href^="#"]').length) {
            //     $(this).addClass('has-menu-arrow');
            // }
            if ($(this).find('a').attr('href') && $(this).find('a').attr('href').indexOf('#') !== -1 && $(this).find('a').attr('href').split('#')[1]) {
                // If the link contains a hash and something after it (not just # alone)
                $(this).addClass('has-menu-arrow');
            }
        
        });

    });

})(jQuery);


document.addEventListener('DOMContentLoaded', () => {
    // Get the current page URL
    const currentURL = window.location.href;

    // Select all menu li elements
    const menuItems = document.querySelectorAll('.megamenu__items .megamenu__item');

    menuItems.forEach((item) => {
        // Add role="menuitem"
        if (!item.hasAttribute('role')) {
            item.setAttribute('role', 'menuitem');
        }

        // Find the anchor within the li element
        const link = item.querySelector('a');

        // Check if the href of the link matches the current URL
        if (link && link.href === currentURL) {
            // Add 'active-page' class to the li element
            item.classList.add('active-page');
        } else {
            // Remove 'active-page' class from li elements that don't match
            item.classList.remove('active-page');
        }
    });
});
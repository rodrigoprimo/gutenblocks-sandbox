/**
 * Registers a new block provided a unique name and an object defining its behavior.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-registration/
 */
import { registerBlockType } from '@wordpress/blocks';

/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

import tabNavInnerEdit from './edit';
import tabNavInnerSave from './save';

registerBlockType("great-day-improvements/megamenu-items-inner", {
	parent: ["great-day-improvements/megamenu-items"],
	apiVersion: 3,
	title: __('MegaMenu Items Inner', 'great-day-improvements'),
	description: __('MegaMenu Inner block is used the add any type of block in the navigation tab body.', 'great-day-improvements'),
	icon: "dashicons dashicons-welcome-widgets-menus great-day-improvements-block-icon",
	category: "great-day-improvements",
	supports: {
		html: false,
	},
	attributes: {
		id: {
			type: "number",
			default: 1,
		},
		tabattr: {
			type: "boolean",
			default: false,
		},
		parentBlockId: {
			type: "string",
			default: "",
		},
        layout: {
            type: "string",
			default: "",
        },
        contentBlocks: {
            type: 'array',
            default: [],
        },
        menuSections: {
            type: 'array',
            default: [],
        },
        singleMenu: {
            type: 'array',
            default: [],
        },
        sections: {
            type: 'array',
            default: [],
        },
		firstColumnWidth: {
            type: 'string',
            default: '30%',
        },
		secondColumnWidth: {
            type: 'string',
            default: '70%',
        },
		menuTextColor: {
			type: 'string',
            default: '',
		},
		bgColor: {
			type: 'string',
            default: '',
		},
		projectInfoTextColor: {
			type: 'string',
            default: '',
		},
		childMenuTextColor: {
			type: 'string',
            default: '',
		},
	},
	edit: tabNavInnerEdit,
	save: tabNavInnerSave,
});
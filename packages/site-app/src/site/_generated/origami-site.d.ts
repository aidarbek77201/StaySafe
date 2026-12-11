declare module 'virtual:origami-site' {
    import type { MountPageOptions } from '@wix/origami-site/browser'
    export const pages: MountPageOptions['pages']
    export const popups: MountPageOptions['popups']
    export const seoUriByPageId: MountPageOptions['seoUriByPageId']
    /** The default export of src/global/pagesContext/index.ts; {} without it. */
    export const pagesContext: Record<string, unknown>
}

// A menu is imported without its .json extension, which TypeScript never adds; its shape isn't checked.
// One pattern per folder depth of the importing file: a pattern takes only one `*`.
declare module '../global/menus/*'
declare module '../../global/menus/*'
declare module '../../../global/menus/*'
declare module '../../../../global/menus/*'
declare module '../../../../../global/menus/*'
declare module '../../../../../../global/menus/*'
declare module '../../../../../../../global/menus/*'
declare module '../../../../../../../../global/menus/*'

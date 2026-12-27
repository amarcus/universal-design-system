import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

const BRAND_TITLE = 'Universal Design System';
const STORYBOOK_SUFFIX = /\s*[⋅-]\s*Storybook$/;
const DEFAULT_PAGE_TITLES = ['', 'storybook', 'Storybook'];
const darkSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');

function getThemeBase() {
    if (darkSchemeQuery.matches) {
        return 'dark';
    }

    return 'light';
}

function getBrandedTitle(title) {
    const isStorybookTitle = STORYBOOK_SUFFIX.test(title) || DEFAULT_PAGE_TITLES.includes(title);

    if (!isStorybookTitle) {
        return title;
    }

    const pageTitle = title.replace(STORYBOOK_SUFFIX, '');

    if (DEFAULT_PAGE_TITLES.includes(pageTitle)) {
        return BRAND_TITLE;
    }

    return `${pageTitle} ⋅ ${BRAND_TITLE}`;
}

function renameDocumentTitle() {
    const brandedTitle = getBrandedTitle(document.title);

    if (document.title !== brandedTitle) {
        document.title = brandedTitle;
    }
}

addons.setConfig({
    theme: create({ base: getThemeBase(), brandTitle: BRAND_TITLE })
});

renameDocumentTitle();

new MutationObserver(renameDocumentTitle).observe(document.querySelector('title'), {
    childList: true,
    characterData: true,
    subtree: true
});

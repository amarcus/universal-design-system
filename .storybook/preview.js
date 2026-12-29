import { createElement } from 'react';
import { DocsContainer } from '@storybook/addon-docs/blocks';
import { create } from 'storybook/theming';

const COLOR_SCHEMES = {
  light: 'light',
  dark: 'dark',
  auto: 'light dark'
};

const AUTO_PLATFORM = 'auto';

function withTheme(story, context) {
  document.documentElement.style.colorScheme = COLOR_SCHEMES[context.globals.theme];
  return story();
}

function withPlatform(story, context) {
  const platform = context.globals.platform;

  if (platform === AUTO_PLATFORM) {
    document.documentElement.removeAttribute('uds-platform');
  } else {
    document.documentElement.setAttribute('uds-platform', platform);
  }

  return story();
}

function isDarkTheme(theme) {
  if (theme === 'auto') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  return theme === 'dark';
}

function getTokenColor(token, scheme) {
  const probe = document.createElement('div');
  probe.style.colorScheme = scheme;
  probe.style.backgroundColor = `var(${token})`;
  document.body.append(probe);

  const color = getComputedStyle(probe).backgroundColor;
  probe.remove();

  return color;
}

function createDocsTheme(isDark) {
  const base = isDark ? 'dark' : 'light';
  const background = getTokenColor('--uds-general-backs-main', base);

  return create({ base, appContentBg: background, appPreviewBg: background });
}

function ThemedDocsContainer({ children, context }) {
  const theme = context.store.userGlobals.globals.theme;
  const docsTheme = createDocsTheme(isDarkTheme(theme));

  return createElement(DocsContainer, { context, theme: docsTheme }, children);
}

function showBooleanAttributesWithoutValue(code) {
  return code.replace(/ ([a-z][a-z0-9-]*)=""/g, ' $1');
}

function showLucideIconsAsTags(code) {
  return code.replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/g, svg => {
    const name = svg.match(/data-lucide="([^"]+)"/);
    const slot = svg.match(/slot="([^"]+)"/);

    if (!name) {
      return svg;
    }

    if (slot) {
      return `<i slot="${slot[1]}" data-lucide="${name[1]}"></i>`;
    }

    return `<i data-lucide="${name[1]}"></i>`;
  });
}

function withLucideIcons(story) {
  requestAnimationFrame(() => lucide.createIcons());
  return story();
}

function groupAttributes({ argTypes }) {
  return Object.fromEntries(Object.entries(argTypes).map(([name, argType]) => {
    if (argType.table?.category) {
      return [name, argType];
    }

    return [name, { ...argType, table: { ...argType.table, category: 'Attributes' } }];
  }));
}

/** @type { import('@storybook/web-components-vite').Preview } */
const preview = {
  globalTypes: {
    theme: {
      description: 'Color scheme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: ['light', 'dark', 'auto'],
        dynamicTitle: true
      }
    },
    platform: {
      description: 'Desktop or mobile sizes',
      toolbar: {
        title: 'Platform',
        icon: 'mobile',
        items: [AUTO_PLATFORM, 'desktop', 'mobile'],
        dynamicTitle: true
      }
    }
  },
  initialGlobals: {
    theme: 'auto',
    platform: AUTO_PLATFORM
  },
  decorators: [withTheme, withPlatform, withLucideIcons],
  argTypesEnhancers: [groupAttributes],
  parameters: {
    docs: {
      container: ThemedDocsContainer,
      source: {
        transform: code => showBooleanAttributesWithoutValue(showLucideIconsAsTags(code))
      }
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    }
  }
};

export default preview;

const COLOR_SCHEMES = {
  light: 'light',
  dark: 'dark',
  auto: 'light dark'
};

function withTheme(story, context) {
  document.documentElement.style.colorScheme = COLOR_SCHEMES[context.globals.theme];
  return story();
}

function withLucideIcons(story) {
  requestAnimationFrame(() => lucide.createIcons());
  return story();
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
    }
  },
  initialGlobals: {
    theme: 'auto'
  },
  decorators: [withTheme, withLucideIcons],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    }
  }
};

export default preview;

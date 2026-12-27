/** @type { import('@storybook/web-components-vite').StorybookConfig } */
const config = {
  stories: [
    '../stories/**/*.mdx',
    '../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)'
  ],
  staticDirs: [
    { from: '../dist', to: '/uds' },
    { from: '../css', to: '/uds-css' },
    { from: '../js', to: '/uds-js' }
  ],
  addons: [
    '@storybook/addon-vitest',
    '@storybook/addon-docs'
  ],
  features: {
    actions: false,
    interactions: false
  },
  framework: '@storybook/web-components-vite'
};
export default config;

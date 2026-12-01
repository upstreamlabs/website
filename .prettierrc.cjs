/** @type {import('prettier').Config} */
module.exports = {
  printWidth: 120,
  semi: true,
  singleQuote: true,
  tabWidth: 2,
  trailingComma: 'es5',
  useTabs: false,

  plugins: [require.resolve('prettier-plugin-astro')],

  overrides: [
    { files: '*.astro', options: { parser: 'astro' } },
    // These documents include config fragments and excerpts from multiple components.
    {
      files: ['README.md', 'Plan.md', 'docs/design-refresh/upstream-design-refresh-spec.md'],
      options: { embeddedLanguageFormatting: 'off' },
    },
  ],
};

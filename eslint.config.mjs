// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  // Your custom configs here
  {
    // disable Import in body of module; reorder to top.eslintimport/first for *.vue files
    rules: { 'import/first': 'off' }
  }
)

import { defineConfig } from 'tsdown';

export default defineConfig({
  clean: true,
  dts: true,
  format: ['esm', 'cjs'],
  minify: true,
  target: 'es2021',
  // Keep `.js` for CommonJS, since package.json has no `"type": "module"`
  fixedExtension: false,
  // Emit "use strict" in the CommonJS output
  outputOptions: {
    strict: true,
  },
});

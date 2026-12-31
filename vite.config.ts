import cloudflare from "@cloudflare/oxlint-config/vite-plus";
import { defineConfig } from "vite-plus";

// Settings for `vp check`, `vp fmt`, `vp lint` and the pre-commit hook. The site is built by
// Astro with its own Vite, which is configured in `astro.config.mjs` and does not read this file.
export default defineConfig({
  staged: {
    "*": "vp fmt --check --no-error-on-unmatched-pattern",
  },
  fmt: {
    printWidth: 140,
    sortPackageJson: false,
    ignorePatterns: ["dist/", ".astro/", ".wrangler/", "**/*.umd.js", "**/*.astro", "**/*.toml"],
  },
  lint: {
    extends: [cloudflare],
    env: cloudflare.env,
    // Vendored Unicorn Studio builds.
    ignorePatterns: [...cloudflare.ignorePatterns, "**/*.umd.js"],
    // Content types come from `astro sync`, which CI does not run, so type errors are not reported here.
    options: { typeAware: true, typeCheck: false },
    rules: {
      // Style only.
      "eslint/curly": "off",
      "import/consistent-type-specifier-style": "off",
      "quality/no-array-filter-map": "off",
      "typescript/array-type": "off",
      "unicorn/catch-error-name": "off",
      "unicorn/prefer-dom-node-append": "off",
      "unicorn/prefer-native-coercion-functions": "off",
      "unicorn/prefer-string-replace-all": "off",
      "unicorn/text-encoding-identifier-case": "off",

      // Radix, shadcn/ui and React are imported as namespaces.
      "import/no-namespace": "off",

      // Blog feed responses and content entries are not fully typed.
      "quality/no-unsafe-dictionary-type": "off",
      "typescript/no-explicit-any": "off",
      "typescript/no-non-null-assertion": "off",

      // Content collection types are `any` until `astro sync` has run.
      "typescript/no-duplicate-type-constituents": "off",
      "typescript/no-unsafe-argument": "off",
      "typescript/no-unsafe-assignment": "off",
      "typescript/no-unsafe-call": "off",
      "typescript/no-unsafe-member-access": "off",
      "typescript/no-unsafe-return": "off",

      // Astro passes loader helpers as plain functions that do not use `this`.
      "typescript/unbound-method": "off",

      // State is read from the URL and media queries after hydration on purpose.
      "react/set-state-in-effect": "off",

      // No button is inside a form.
      "react/button-has-type": "off",
    },
    overrides: [
      {
        files: ["**/*.astro"],
        globals: { Astro: "readonly" },
        rules: {
          // Inline scripts are sent to browsers as written and use older syntax on purpose.
          "eslint/no-empty": "off",
          "eslint/no-var": "off",
          "eslint/prefer-arrow-callback": "off",
          "unicorn/consistent-function-scoping": "off",
          "unicorn/prefer-optional-catch-binding": "off",
        },
      },
      {
        // Inline scripts here use variables passed with `define:vars`.
        files: ["src/components/TranslationNotice.astro", "src/layouts/base.astro"],
        rules: { "eslint/no-undef": "off" },
      },
    ],
  },
});

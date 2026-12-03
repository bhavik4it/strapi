import type { OxlintOverride } from 'oxlint';

/**
 * Consumer fixtures of the type checks (`tests-next/types/registries/fixtures`).
 *
 * They are compiled, never run, and write what applications write: `export module Public`,
 * `export {}` to make a file a module, and a bare `value.key;` read under `@ts-expect-error`.
 * Mirrors the fixture overrides of `tests-next/types/registries/.eslintrc.cjs`. The glob starts with
 * `**` because override globs resolve from this package's directory.
 */
export const typeFixtures = {
  files: ['**/tests-next/types/registries/fixtures/**'],
  rules: {
    'no-unused-expressions': 'off',
    'typescript/prefer-namespace-keyword': 'off',
    'typescript/no-useless-empty-export': 'off',
  },
} satisfies OxlintOverride;

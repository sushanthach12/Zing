import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

/** Forbids imports whose path matches any of the patterns. */
const forbid = (message, ...regexes) => ({
  "no-restricted-imports": [
    "error",
    { patterns: regexes.map((regex) => ({ regex, message })) },
  ],
});

const FEATURES = ["auth", "conversations", "marketing", "shell", "users"];

/** Forbids deep imports into features; `slash` "?" forbids the index too. */
const featureBoundary = (files, features, slash = "") => ({
  files,
  rules: {
    "no-restricted-syntax": [
      "error",
      {
        selector: `ImportDeclaration[source.value=/^@\\u002Fcomponents\\u002F(${features.join("|")})(\\u002F${slash ? "|$" : ""})/]`,
        message: slash
          ? "Shared code must not depend on a feature."
          : "Import from the feature's index instead.",
      },
    ],
  },
});

const NO_TESTS = "^@test/";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  globalIgnores([".next/**", "next-env.d.ts", "docs/**"]),
  {
    rules: {
      "no-console": "error",
      "react/no-danger": "error",
      "@typescript-eslint/no-explicit-any": "error",
    },
  },
  {
    files: ["src/**"],
    rules: forbid("Application code must not import test code.", NO_TESTS),
  },
  {
    files: ["src/domain/**"],
    rules: forbid("domain/ may import only domain/.", "^(?!@/domain/)"),
  },
  {
    files: ["src/data/**"],
    rules: forbid(
      "data/ may not import di/, server/, app/ or components/.",
      "^@/(di|server|app|components)/",
      NO_TESTS,
    ),
  },
  {
    files: ["src/components/**"],
    rules: forbid(
      "Components reach data through hooks and @/di/browser.",
      "^@/(data|server|app)/",
      "^@/di/(?!browser$)",
      NO_TESTS,
    ),
  },
  {
    files: ["src/components/**/views/**", "src/components/**/*-view.tsx"],
    rules: forbid(
      "Views take props only: no fetching, stores or data access.",
      "^@tanstack/react-query$",
      "^@/(data|server|app|di|store)/",
      NO_TESTS,
    ),
  },
  // A feature's internals are private; everyone else imports its index.
  featureBoundary(["src/**"], FEATURES),
  ...FEATURES.map((feature) =>
    featureBoundary(
      [`src/components/${feature}/**`],
      FEATURES.filter((other) => other !== feature),
    ),
  ),
  featureBoundary(["src/components/{shared,ui,icons}/**"], FEATURES, "?"),
]);

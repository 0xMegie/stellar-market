import coreWebVitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

// Flat config replacing .eslintrc.json: `next lint` was removed in Next.js 16,
// so ESLint is now run directly (`npm run lint`). eslint-config-next already
// registers the jsx-a11y plugin, so the accessibility rules below apply.
const config = [
  ...coreWebVitals,
  ...typescript,
  {
    rules: {
      "jsx-a11y/alt-text": "error",
      "jsx-a11y/click-events-have-key-events": "warn",
      "jsx-a11y/no-static-element-interactions": "warn",
      "jsx-a11y/label-has-associated-control": [
        "error",
        { required: { some: ["nesting", "id"] } },
      ],
    },
  },
  {
    ignores: [".next/**", "out/**", "build/**", "public/**", "next-env.d.ts"],
  },
];

export default config;

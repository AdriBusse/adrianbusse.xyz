import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  {
    ignores: ["public/**"],
  },
  ...nextCoreWebVitals,
];

export default eslintConfig;

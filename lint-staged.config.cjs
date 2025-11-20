const path = require("path");

const buildEslintCommand = (filenames) =>
  `npm run lint -- --file ${filenames
    .map((f) => path.relative(process.cwd(), f))
    .join(" --file ")}`;

module.exports = {
  "**/*.{js,jsx,ts,tsx,cjs}": [buildEslintCommand, "prettier --write"],
  "**/*.{css,md,json,yml}": "prettier --write",
};

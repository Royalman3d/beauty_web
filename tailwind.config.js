// tailwind.config.js
module.exports = {
  content: ["./*.html"], // Adjust if your HTML files are in a different directory
  theme: {
    extend: {},
  },
  plugins: [require("tailwind-scrollbar")],
};

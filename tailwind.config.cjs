// Rebuild tailwind.css after changing classes in index.html:
//   npx tailwindcss@3 -c tailwind.config.cjs -i src/tailwind.css -o tailwind.css --minify
module.exports = {
  content: ['./index.html'],
  theme: { extend: { fontFamily: { sans: ['Inter', 'sans-serif'], mono: ['JetBrains Mono', 'monospace'] } } },
};

// Babel is ONLY used by Jest here (Vite uses esbuild, not Babel).
// It turns modern JS + JSX into something Jest/Node can run.
module.exports = {
  presets: [
    ["@babel/preset-env", { targets: { node: "current" } }],
    ["@babel/preset-react", { runtime: "automatic" }], // no need to import React
  ],
};

const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const { GenerateSW } = require("workbox-webpack-plugin");

module.exports = (env, argv) => {
  const isProduction = argv && argv.mode === "production";

  return {
    mode: isProduction ? "production" : "development",
    entry: "./src/index.js",
    output: {
      path: path.resolve(__dirname, "dist"),
      filename: "bundle.js",
      clean: true,
      publicPath: "/workers-task/",
    },
    module: {
      rules: [
        { test: /\.css$/, use: [MiniCssExtractPlugin.loader, "css-loader"] },
      ],
    },
    plugins: [
      new HtmlWebpackPlugin({ template: "./src/index.html" }),
      new MiniCssExtractPlugin(),
      // ✅ Правильная конфигурация для Webpack-плагина
      isProduction &&
        new GenerateSW({
          clientsClaim: true,
          skipWaiting: true,
          swDest: "service-worker.js",
          cleanupOutdatedCaches: true,
          // ✅ Ключевые настройки для подпапки GitHub Pages:
          modifyURLPrefix: { "/": "/workers-task/" }, // Переписываем пути кеша
          scope: "/workers-task/", // Ограничиваем область SW
          navigateFallback: "/workers-task/index.html", // Fallback для SPA
        }),
    ].filter(Boolean),

    devServer: {
      static: "./dist",
      port: 8080,
      open: true,
      hot: true,
      historyApiFallback: true,
    },
  };
};

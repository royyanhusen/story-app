const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");

module.exports = {
  entry: {
    app: path.resolve(__dirname, "src/js/index.js"),
  },
  output: {
    filename: "[name].bundle.js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },
  module: {
    rules: [
      // SCSS
      {
        test: /\.(s[ac]ss)$/i,
        use: [
          "style-loader",
          "css-loader",
          {
            loader: "postcss-loader",
            options: {
              postcssOptions: { plugins: [require("autoprefixer")] },
            },
          },
          "sass-loader",
        ],
      },
      // CSS murni (bootstrap-icons)
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin({
      title: "Home",
      filename: "index.html",
      template: path.resolve(__dirname, "src/views/index.html"),
      templateParameters: {
        brandName: "Story App",
      },
    }),
    new HtmlWebpackPlugin({
      title: "Add Story",
      filename: "transactions/add.html",
      template: path.resolve(__dirname, "src/views/transactions/add.html"),
      templateParameters: {
        brandName: "Story App",
      },
    }),
    new HtmlWebpackPlugin({
      title: "Edit Story",
      filename: "transactions/edit.html",
      template: path.resolve(__dirname, "src/views/transactions/edit.html"),
      templateParameters: {
        brandName: "Story App",
      },
    }),

      new HtmlWebpackPlugin({
      title: "Profile",
      filename: "transactions/profile.html",
      template: path.resolve(__dirname, "src/views/transactions/profile.html"),
      templateParameters: {
        brandName: "Story App",
      },
    }),


    new CopyWebpackPlugin({
      patterns: [
        {
          from: path.resolve(__dirname, "src/public/"),
          to: path.resolve(__dirname, "dist/"),
        },
      ],
    }),
    new CleanWebpackPlugin(),
  ],
};

const HtmlWebpackPlugin = require("html-webpack-plugin");
const { DefinePlugin } = require("webpack");
const { ModuleFederationPlugin } = require("webpack").container;
const ConsoleLogOnBuildWebpackPlugin = require("./ConsoleLogOnBuildWebpackPlugin.cjs");
const { BundleAnalyzerPlugin } = require("webpack-bundle-analyzer");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({
  path: path.resolve("env", `.env.${process.env.NODE_ENV}`)
});

module.exports = {
  entry: "./src/index.tsx",
  mode: process.env.NODE_ENV,
  profile: true,
  cache: {
    type: "filesystem",
    allowCollectingMemory: true
  },
  devServer: {
    port: 8080,
    devMiddleware: {
      publicPath: "http://localhost:8080/"
    },
    historyApiFallback: true //当服务器收到一个它不认识的请求（比如 /search）时，它不再返回 404，而是假装没看见，统一返回 index.html。一旦 index.html 加载，React Router 脚本就会运行，它会发现地址栏是 /search，然后自动渲染出 <Search /> 组件。
  },
  devtool: "cheap-module-source-map", // 只包含行号，不包含列号
  // devtool: "eval-source-map", // 适合HMR，能提供最快的二次构建速度
  // devtool: "hidden-source-map", // 看不到源码，无指向map文件的注释
  // devtool: "source-map", // 最完整的source map
  output: {
    path: path.resolve(__dirname, "build"),
    filename: "js/[name].[contenthash].bundle.js", // 只影响最初加载的输出文件
    chunkFilename: "js/[name].[chunkhash].js", // non-initial chunk
    publicPath: "http://localhost:8080/"
  },
  optimization: {
    usedExports: true,
    // 开启压缩
    minimize: false,
    minimizer: [
      "...", // 访问默认插件
      new CssMinimizerPlugin()
    ],
    splitChunks: {
      chunks(chunk) {
        if (chunk.name === "mf_employee") {
          return false;
        }
        return true;
      },
      cacheGroups: {
        // reactVendors: {
        //   test: /[\\/]node_modules[\\/](react|react-dom)[\\/]/,
        //   name: "react-vendors-remote",
        //   priority: 30, // 优先级最高，确保优先满足这个组
        //   reuseExistingChunk: true
        // },
        defaultVendors: {
          test: /[\\/]node_modules[\\/](?!(react|react-dom)[\\/])/,
          // 关键点：将 name 明确设置为一个字符串，覆盖 Webpack 5 的 name: false 默认值
          name: "default-vendors-remote",
          priority: -10,
          reuseExistingChunk: true
        }
      }
    }
  },
  resolve: {
    // 1. 按顺序匹配后缀：如果找不到 index，就找 index.tsx，再找 index.ts ...
    extensions: [".tsx", ".ts", ".jsx", ".js"],
    // 2. 告诉 Webpack 哪些目录下查找第三方模块（减少搜索层级）
    modules: [path.resolve(__dirname, "src"), "node_modules"],
    // 3. 路径别名（减少相对路径 ../../../ 的计算）
    alias: {
      "@": path.resolve(__dirname, "src") // 记得在tsconfig也配置别名，这里的alias只针对webpack打包
    }
  },
  module: {
    rules: [
      {
        test: /\.[jt]sx?$/, // 匹配 .js, .jsx, .ts, .tsx
        exclude: /node_modules/,
        loader: "babel-loader" // 它的唯一工作就是将匹配到的文件（由 test 和 exclude 确定）交给 Babel 核心引擎去处理，会读取babel.config.js。
      },
      {
        test: /.css$/,
        use: [MiniCssExtractPlugin.loader, "css-loader", "postcss-loader"]
        // use: [
        //   {
        //     loader: "style-loader"
        //   },
        //   {
        //     loader: "css-loader"
        //   }
        // ]
      },
      {
        // 1. 处理字体文件
        test: /\.(woff2?|eot|ttf|otf)$/i,
        type: "asset/resource", // Webpack 5 内置的 Asset Modules
        generator: {
          // 自定义输出路径和名称
          filename: "fonts/[name].[contenthash][ext]"
        }
      }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./index.html"
    }),
    new DefinePlugin({
      "process.env.MODE": JSON.stringify(process.env.MODE)
    }),
    new ConsoleLogOnBuildWebpackPlugin(),
    new BundleAnalyzerPlugin({
      analyzerMode: "static", // 在一个服务器上打开报告
      reportFilename: "bundle-report.html",
      openAnalyzer: false // 自动在浏览器中打开报告
    }),
    new MiniCssExtractPlugin({
      filename: "styles/[name].[contenthash].css",
      chunkFilename: "styles/[id].[contenthash].css"
    }),
    new ModuleFederationPlugin({
      name: "mf_employee",
      filename: "js/mf_employee.js",
      exposes: {
        "./Employee": `${path.resolve("src", "mf")}/index.js`
      },
      shared: {
        react: { singleton: true, requiredVersion: "19.2.1", import: false },
        "react-dom": {
          singleton: true,
          requiredVersion: "19.2.1",
          import: false
        }
      }
    })
  ]
};

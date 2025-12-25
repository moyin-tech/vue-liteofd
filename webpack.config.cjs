const path = require('path');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const { VueLoaderPlugin } = require('vue-loader');
const { external } = require('jszip');

module.exports = {
  entry: './src/index.ts',
  output: {
    filename: 'index.js',
    path: path.resolve(__dirname, 'dist'),
    library: 'vue-liteofd',
    libraryTarget: 'umd',
    globalObject: 'this'
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: [
          {
            loader: 'ts-loader',
            options: {
              transpileOnly: true, // 只转译,不做类型检查
              happyPackMode: true  // 优化构建速度
            },
          },
        ],
        exclude: /node_modules/,
      },
      {
        test: /\.vue$/,
        loader: 'vue-loader'
      },
      {
        test: /\.scss$/, // 匹配 .scss 文件
        use: [
          'vue-style-loader', // 将 CSS 注入 Vue 组件
          'css-loader',       // 将 CSS 转为 CommonJS 模块
          'sass-loader'       // 将 SCSS 编译为 CSS
        ]
      },
      {
        test: /\.css$/,
        use: ['vue-style-loader', 'style-loader', 'css-loader'],
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: 'asset/resource',
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/,
        use: [
          {
            loader: 'file-loader',
            options: {
              name: '[name].[ext]',
              outputPath: 'fonts/'
            }
          }
        ]
      }
    ],
  },
  mode: 'production',
  resolve: {
    extensions: ['.tsx', '.ts', '.js', '.vue'],
  },
  plugins: [
    new CopyWebpackPlugin({
      patterns: [
        { from: 'public/assets', to: 'assets' },
        // 复制src/index.d.ts到dist目录
        { from: 'src/index.d.ts', to: 'index.d.ts' }
      ],
    }),
    new VueLoaderPlugin()
  ],
  externals: [
    'vue'
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'),
    },
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  },
};

const path = require('path')
const src = __dirname + "/src"
const dist = __dirname + "/docs"
const webpack = require('webpack')
const MonacoWebpackPlugin = require('monaco-editor-webpack-plugin')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const CopyFilePlugin = require('copy-webpack-plugin')

module.exports = {
  mode: process.env.NODE_ENV === 'production' ? 'development' : 'production',
  devtool: 'source-map',
  devServer: {
    allowedHosts: 'all',
    static: dist,
    client: process.env.URL ? { webSocketURL: process.env.URL.replace(/^http/, 'ws') + '/ws' } : undefined,
    // webpack-dev-server 5+ has no WriteFilePlugin support; write the build to docs/ like before
    devMiddleware: {
      writeToDisk: true
    }
  },
  context: src,
  entry: {
    'editor': './js/editor/index.js',
    'dashboard': './js/dashboard/index.js',
    'serviceWorker': './serviceWorker/js/ws.js',
    "editor.worker": 'monaco-editor/esm/vs/editor/editor.worker.js',
    "json.worker": 'monaco-editor/esm/vs/language/json/json.worker',
    "css.worker": 'monaco-editor/esm/vs/language/css/css.worker',
    "html.worker": 'monaco-editor/esm/vs/language/html/html.worker',
    "ts.worker": 'monaco-editor/esm/vs/language/typescript/ts.worker'
  },
  output: {
		globalObject: 'self',
    filename: './[name].bundle.js',
    sourceMapFilename: './map/[id].[chunkhash].js.map',
    chunkFilename: './chunk/[id].[chunkhash].js',
    assetModuleFilename: '[contenthash][ext]',
    path: dist,
    publicPath: "",
    // docs/ only holds build output; remove chunks and maps left over from earlier builds
    clean: true
  },
  resolve: {
    alias: {
      '@': path.resolve(src, '/js/')
    },
    fallback: {
      // webpack 5 no longer polyfills Node core modules; the app uses EventEmitter in the browser
      events: require.resolve('events/'),
      // @nojaja/htmlparser extends Node's Stream
      stream: require.resolve('stream-browserify'),
      buffer: require.resolve('buffer/')
    }
  },
  module: {
    rules: [{
      test: /\.css$/,
      use: ['style-loader', 'css-loader']
    }, {
      test: /\.(woff|woff2|eot|ttf|svg)$/,
      type: 'asset/resource'
    }
  ]
  },
  plugins: [
    new webpack.ProvidePlugin({
      // Node globals that webpack 4 used to provide (used by stream-browserify)
      Buffer: ['buffer', 'Buffer'],
      process: 'process/browser',
      $: 'jquery',
      jQuery: 'jquery',
      'window.jQuery': 'jquery'
    }),
    new MonacoWebpackPlugin({
    // https://github.com/Microsoft/monaco-editor-webpack-plugin#options
    // Include a subset of languages support
    // Some language extensions like typescript are so huge that may impact build performance
    // e.g. Build full languages support with webpack 4.0 takes over 80 seconds
    // Languages are loaded on demand at runtime
    languages: ['javascript', 'css', 'html', 'typescript']
    }),
    new HtmlWebpackPlugin({
      inject: true,
      chunks: ['dashboard'],
      template: './html/index.html',
      filename: './index.html',
      // keep the bundle at the end of <body>, as in html-webpack-plugin 4
      inject: 'body',
      scriptLoading: 'blocking'
    }),
    new HtmlWebpackPlugin({
      inject: true,
      chunks: ['editor'],
      template: './html/editor.html',
      filename: './editor.html',
      // keep the bundle at the end of <body>, as in html-webpack-plugin 4
      inject: 'body',
      scriptLoading: 'blocking'
    }),
    new CopyFilePlugin({
      patterns: [
        // copy as is: webpack 5 would otherwise minify these files
        { from: 'css/*.css', to: dist, info: { minimized: true } },
        { from: 'html/blank.html', to: dist, info: { minimized: true } },
        { from: 'serviceWorker/js/ws.js', to: dist, info: { minimized: true } },
        { from: 'sample/*/*.*', to: dist, info: { minimized: true } }
      ]
    })
  ]
}
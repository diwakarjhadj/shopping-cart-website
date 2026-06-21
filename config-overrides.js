const path = require('path');
const webpack = require('webpack');

module.exports = function override(config) {
  config.resolve.alias = {
    ...config.resolve.alias,
    process: path.resolve(__dirname, 'src/shims/process.js'),
    got: path.resolve(__dirname, 'src/api/gotBrowser.ts'),
    'got/dist/source/index.js': path.resolve(__dirname, 'src/api/gotBrowser.ts'),
  };

  config.resolve.fallback = {
    ...config.resolve.fallback,
    buffer: require.resolve('buffer/'),
    crypto: require.resolve('crypto-browserify'),
    stream: require.resolve('stream-browserify'),
    util: require.resolve('util/'),
    assert: require.resolve('assert/'),
    url: require.resolve('url/'),
    http: false,
    https: false,
    http2: false,
    zlib: false,
    fs: false,
    net: false,
    tls: false,
    dns: false,
    os: false,
    path: false,
    child_process: false,
  };

  config.plugins = [
    ...config.plugins,
    new webpack.ProvidePlugin({
      Buffer: ['buffer', 'Buffer'],
      process: path.resolve(__dirname, 'src/shims/process.js'),
    }),
  ];

  return config;
};

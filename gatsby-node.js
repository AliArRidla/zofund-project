const TerserPlugin = require('terser-webpack-plugin')

exports.onCreateWebpackConfig = ({ actions, stage }) => {
  if (stage === 'build-javascript') {
    // Disable source maps for production builds
    actions.setWebpackConfig({
      devtool: false,
    })

    // Use TerserPlugin for minification and obfuscation
    actions.setWebpackConfig({
      optimization: {
        minimize: true,
        minimizer: [
          new TerserPlugin({
            terserOptions: {
              sourceMap: false,
              compress: {
                drop_console: true, // Remove console.log statements (optional)
              },
              mangle: {
                // Keep class names unchanged (if you're using classes)
                keep_classnames: true,
                // Keep function names unchanged
                keep_fnames: true,
              },
            },
          }),
        ],
      },
    })
  }
}

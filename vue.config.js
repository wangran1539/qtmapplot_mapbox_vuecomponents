const path = require('path')

function resolve (dir) {
    return path.join(__dirname, dir)
}

module.exports = {
  // 扩展 webpack 配置，使 packages 加入编译
  // chainWebpack 是一个函数，会接收一个基于 webpack-chain 的 ChainableConfig 实例。允许对内部的 webpack 配置进行更细粒度的修改
  chainWebpack: config => {
    config.module
      .rule('js')
      .include
      .add(__dirname + 'packages') // 注意这里需要绝对路径，所以要拼接__dirname
      .end()
      .use('babel')
      .loader('babel-loader')
      .tap(options => {
        // 修改它的选项...
          console.log('chainWebpack', options)
        return options
      })
    //   依赖打包加密开关
    // config.devtool('cheap-eval-source-map')
  },
  configureWebpack: {
    resolve: {
      alias: {
        // 别名地址配置
        '@': resolve('src'),
        '@p':resolve('plugins'),
        '@pd':resolve('pluginDirectory'),
        '@ud':resolve('plugins/js/class/uiDirectory'),
        
      }
      },
      module: {
          rules: [
              {
                  test: /\.js$/,
                  include: [path.resolve(__dirname, 'plugins'), path.resolve(__dirname, 'pluginDirectory')],
                  use: {
                      loader: 'babel-loader',
                      options: {
                          plugins: ['@babel/plugin-proposal-optional-chaining']
                      }
                  }
              }
          ]
      }
  },
  devServer: {
    // host: '0.0.0.0',
    // port: '/api' || 80,
    // open: true,
    proxy: {
      // detail: https://cli.vuejs.org/config/#devserver-proxy
      '/api' : {
        target: `http://192.168.3.11:9990`,
        changeOrigin: true,
        pathRewrite: {
          '^/api' : ''
        }
      }
    },
    disableHostCheck: true
  },
}

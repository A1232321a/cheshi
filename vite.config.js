

//vite.config.js

import { defineConfig } from 'vite';
import uni from '@dcloudio/vite-plugin-uni';

export default defineConfig({
//#ifdef H5
  plugins: [uni()],
  server: {
    host: "0.0.0.0", // 监听所有IP地址，包括局域网IP
    port: 5173,      // 指定开发服务器端口
    proxy: {         // 为开发服务器配置自定义代理规则
      "/h5api": {
        target: "https://tea.qingnian8.com", 
		// target: "https://tiyu.baidu.com", 
        changeOrigin: true,                  // 是否换源
        rewrite: (path) => path.replace(/^\/h5api/, ""), // 重写路径
      }
    }
  },
//#endif
});


// import { defineConfig } from 'vite';
// import uni from '@dcloudio/vite-plugin-uni';

// export default defineConfig({
//   plugins: [uni()],
//   server: {
//     host: "0.0.0.0", // 监听所有IP地址，包括局域网IP
//     port: 5173,      // 指定开发服务器端口

//   }
// });
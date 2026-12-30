import { defineConfig } from 'lvyjs';
import postcss from 'lvyjs-plugin-postcss';
import { join } from 'path';
const __dirname = process.cwd();
export default defineConfig({
  plugins: [postcss()],
  watch: [
    'src/**/*.{ts,tsx,js,jsx,json,html}'
  ],
  alias: {
    entries: [{ find: '@src', replacement: join(__dirname, 'src') }]
  },
  assets: {
    // 支持图片、字体、文本等静态资源
    filter: /\.(png|jpg|jpeg|gif|svg|webp|ico|yaml|txt|ttf|md)$/
  },
  build: {
    input: 'src',
    dir: 'lib',
    dts: true
  }
});

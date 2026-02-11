import resolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';

const banner = `/*!
 * vHost v${process.env.npm_package_version || '1.0.0'}
 * (c) ${new Date().getFullYear()}
 * @license MIT
 */`;

export default [
  // ES Module 构建（用于现代打包工具）
  {
    input: 'src/index.js',
    output: {
      file: 'dist/vhost.esm.js',
      format: 'esm',
      banner,
      sourcemap: true,
    },
    plugins: [resolve()],
  },

  // ES Module 压缩版本
  {
    input: 'src/index.js',
    output: {
      file: 'dist/vhost.esm.min.js',
      format: 'esm',
      banner,
      sourcemap: true,
    },
    plugins: [resolve(), terser()],
  },

  // UMD 构建（用于 Node.js 和浏览器）
  {
    input: 'src/index.js',
    output: {
      file: 'dist/vhost.umd.js',
      format: 'umd',
      name: 'VHost',
      banner,
      sourcemap: true,
    },
    plugins: [resolve()],
  },

  // UMD 压缩版本
  {
    input: 'src/index.js',
    output: {
      file: 'dist/vhost.umd.min.js',
      format: 'umd',
      name: 'VHost',
      banner,
      sourcemap: true,
    },
    plugins: [resolve(), terser()],
  },

  // IIFE 构建（用于直接在浏览器中使用 <script> 标签）
  {
    input: 'src/index.js',
    output: {
      file: 'dist/vhost.iife.js',
      format: 'iife',
      name: 'VHost',
      banner,
      sourcemap: true,
    },
    plugins: [resolve()],
  },

  // IIFE 压缩版本
  {
    input: 'src/index.js',
    output: {
      file: 'dist/vhost.iife.min.js',
      format: 'iife',
      name: 'VHost',
      banner,
      sourcemap: true,
    },
    plugins: [resolve(), terser()],
  },
];

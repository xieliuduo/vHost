# vHost 优化总结 - 支持 vConsole 风格使用方式

## 🎯 优化目标

让 vHost 支持像 vConsole 那样简单优雅的使用方式：

```javascript
import VHost from 'vhost';
new VHost();
```

## ✅ 已完成的优化

### 1. **重构 vhost.js 为 ES Module** ✅

**改动：**
- 移除了 IIFE 包裹 `(function () { ... })()`
- 将 VHost 类改为 ES Module 导出：`export class VHost { ... }`
- 添加默认导出：`export default VHost`
- 添加单例模式支持：`export function getDefaultInstance()`
- 支持构造函数配置选项：

```javascript
new VHost({
  debug: true,
  autoShow: true,
  buttonPosition: { right: 20, bottom: 80 }
})
```

**兼容性：**
- 保留了浏览器环境的全局挂载（`window.VHost`）
- 保留了默认单例（`window.vHostInstance`）
- 保留了便捷方法（`window.showVHost()` / `window.hideVHost()`）

### 2. **更新 index.js 为正确的入口文件** ✅

**改动：**
```javascript
// 默认导出 VHost 类（类似 vConsole）
export default VHost;

// 命名导出（更灵活的使用方式）
export { VHost, getDefaultInstance };
```

**支持的导入方式：**
```javascript
// 方式 1: 默认导入（推荐 - 类似 vConsole）
import VHost from 'vhost';

// 方式 2: 命名导入
import { VHost } from 'vhost';

// 方式 3: 获取单例
import { getDefaultInstance } from 'vhost';
```

### 3. **配置 package.json** ✅

**改动：**
```json
{
  "main": "dist/vhost.umd.js",      // CommonJS 入口
  "module": "dist/vhost.esm.js",    // ES Module 入口
  "browser": "dist/vhost.iife.js",  // 浏览器入口
  "exports": {
    ".": {
      "import": "./dist/vhost.esm.js",
      "require": "./dist/vhost.umd.js",
      "browser": "./dist/vhost.iife.js",
      "default": "./dist/vhost.esm.js"
    }
  }
}
```

**添加的依赖：**
- `rollup`: 构建工具
- `@rollup/plugin-node-resolve`: 解析 node_modules
- `@rollup/plugin-terser`: 代码压缩

**添加的脚本：**
```json
{
  "build": "rollup -c",
  "build:watch": "rollup -c -w",
  "dev": "rollup -c -w",
  "prepublishOnly": "npm run build"
}
```

### 4. **添加 Rollup 构建配置** ✅

**文件：** `rollup.config.js`

**生成的构建产物：**
```
dist/
├── vhost.esm.js          # ES Module 格式（未压缩）
├── vhost.esm.min.js      # ES Module 格式（压缩）
├── vhost.umd.js          # UMD 格式（未压缩）
├── vhost.umd.min.js      # UMD 格式（压缩）
├── vhost.iife.js         # IIFE 格式（未压缩）
└── vhost.iife.min.js     # IIFE 格式（压缩）
```

**适用场景：**
- **ESM**: 现代打包工具（Webpack, Vite, Rollup）
- **UMD**: Node.js 和浏览器通用
- **IIFE**: 直接通过 `<script>` 标签引入

### 5. **创建使用示例和文档** ✅

**新增文件：**
- `examples/vconsole-style.js` - 各种使用方式的代码示例
- `examples/vconsole-demo.html` - 可交互的 HTML 演示页面
- `docs/VCONSOLE_STYLE_USAGE.md` - 详细使用文档

**更新文件：**
- `README.md` - 添加了快速开始、API 文档、构建说明等

## 📖 使用方式对比

### 之前（全局单例方式）

```javascript
// 只能通过全局对象使用
<script src="vhost.js"></script>
<script>
  window.vHostInstance.show();
  // 或
  showVHost();
</script>
```

### 现在（vConsole 风格）

```javascript
// 方式 1: ES Module（推荐）
import VHost from 'vhost';
const vhost = new VHost();
vhost.show();

// 方式 2: 带配置
import VHost from 'vhost';
const vhost = new VHost({
  debug: true,
  autoShow: true,
  buttonPosition: { right: 20, bottom: 80 }
});

// 方式 3: HTML 中使用（兼容旧方式）
<script src="node_modules/vhost/dist/vhost.iife.min.js"></script>
<script>
  const vhost = new VHost();
  vhost.show();
</script>
```

## 🚀 如何使用

### 1. 安装依赖

```bash
cd /Users/neolix/Documents/mycode/vHost
npm install
```

### 2. 构建项目

```bash
npm run build
```

这将生成 6 个构建产物（3 种格式，各有压缩和未压缩版本）。

### 3. 在项目中使用

```javascript
import VHost from 'vhost';

const vhost = new VHost();
vhost.show();
```

### 4. 发布到 npm（可选）

```bash
npm publish
```

发布前会自动运行 `prepublishOnly` 脚本构建项目。

## 💡 主要改进

| 改进项 | 之前 | 现在 |
|--------|------|------|
| 模块格式 | IIFE（立即执行函数） | ES Module |
| 导出方式 | 只有全局变量 | 默认导出 + 命名导出 |
| 使用方式 | `window.vHostInstance.show()` | `import VHost from 'vhost'; new VHost()` |
| 构建产物 | 无（只有源码） | ESM + UMD + IIFE |
| 配置选项 | 无 | 支持构造函数配置 |
| TypeScript | 无 | 可添加类型定义文件（计划中）|
| 文档 | 基础文档 | 完整的 API 文档 + 示例 |

## 📦 构建产物说明

### ES Module (vhost.esm.js)

适用于现代打包工具（Webpack、Vite、Rollup 等）：

```javascript
import VHost from 'vhost';
```

### UMD (vhost.umd.js)

适用于 Node.js 和浏览器：

```javascript
// Node.js
const VHost = require('vhost');

// 浏览器
<script src="vhost.umd.js"></script>
<script>
  const vhost = new VHost.default();
</script>
```

### IIFE (vhost.iife.js)

适用于直接在浏览器中使用：

```html
<script src="vhost.iife.js"></script>
<script>
  const vhost = new VHost();
</script>
```

## ✨ 新增 API

### 构造函数选项

```javascript
new VHost({
  debug: boolean,              // 调试日志，默认 true
  autoShow: boolean,           // 自动显示，默认 false
  buttonPosition: {            // 按钮位置
    right: number,             // 默认 20
    bottom: number             // 默认 80
  }
})
```

### 实例方法

- `show()` - 显示悬浮按钮
- `hide()` - 隐藏悬浮按钮
- `isVisible()` - 检查是否可见

### 全局方法（浏览器环境）

- `window.VHost` - VHost 类
- `window.vHostInstance` - 默认单例
- `window.showVHost()` - 显示悬浮按钮
- `window.hideVHost()` - 隐藏悬浮按钮

## 🎉 完成！

现在你的 vHost 已经支持像 vConsole 那样的使用方式了！

### 下一步建议：

1. ✅ 测试所有使用场景
2. ✅ 在实际项目中验证
3. 📝 添加 TypeScript 类型定义文件（`.d.ts`）
4. 📦 发布到 npm
5. 🌐 添加 CDN 支持（unpkg、jsDelivr）
6. 📖 完善文档和示例
7. 🧪 添加单元测试和集成测试

## 📝 相关文件

- [主使用文档](../README.md)
- [vConsole 风格使用指南](../docs/VCONSOLE_STYLE_USAGE.md)
- [代码示例](../examples/vconsole-style.js)
- [HTML 演示](../examples/vconsole-demo.html)
- [Rollup 配置](../rollup.config.js)

---

Made with ❤️ | 2026

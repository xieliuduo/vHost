# vHost 使用指南 - vConsole 风格

## 📦 安装

```bash
npm install vhost
# 或
yarn add vhost
# 或
pnpm add vhost
```

## 🚀 快速开始

### 方式 1: ES Module（推荐）

类似 vConsole 的使用方式：

```javascript
import VHost from 'vhost';

// 创建实例
const vhost = new VHost();

// 显示悬浮按钮
vhost.show();
```

### 方式 2: 带配置选项

```javascript
import VHost from 'vhost';

const vhost = new VHost({
  debug: true,              // 开启调试日志
  autoShow: true,           // 自动显示悬浮按钮
  buttonPosition: {         // 自定义按钮位置
    right: 20,
    bottom: 80
  }
});
```

### 方式 3: 在 HTML 中使用

```html
<!DOCTYPE html>
<html>
<head>
  <title>vHost Demo</title>
</head>
<body>
  <!-- 方式 A: 使用 IIFE 版本 -->
  <script src="node_modules/vhost/dist/vhost.iife.min.js"></script>
  <script>
    const vhost = new VHost();
    vhost.show();
  </script>

  <!-- 方式 B: 使用 ES Module -->
  <script type="module">
    import VHost from './node_modules/vhost/dist/vhost.esm.js';
    const vhost = new VHost();
    vhost.show();
  </script>
</body>
</html>
```

### 方式 4: 使用 CDN

```html
<!-- unpkg -->
<script src="https://unpkg.com/vhost/dist/vhost.iife.min.js"></script>

<!-- jsDelivr -->
<script src="https://cdn.jsdelivr.net/npm/vhost/dist/vhost.iife.min.js"></script>

<script>
  const vhost = new VHost();
  vhost.show();
</script>
```

## 🎨 在现代框架中使用

### React

```jsx
import { useEffect, useRef } from 'react';
import VHost from 'vhost';

function App() {
  const vhostRef = useRef(null);

  useEffect(() => {
    // 创建实例
    vhostRef.current = new VHost({ autoShow: true });

    // 清理
    return () => {
      vhostRef.current?.hide();
    };
  }, []);

  return <div>Your App</div>;
}
```

### Vue 3

```vue
<script setup>
import { onMounted, onUnmounted } from 'vue';
import VHost from 'vhost';

let vhost = null;

onMounted(() => {
  vhost = new VHost({ autoShow: true });
});

onUnmounted(() => {
  vhost?.hide();
});
</script>

<template>
  <div>Your App</div>
</template>
```

### Next.js

```jsx
'use client';

import { useEffect } from 'react';

export default function VHostProvider({ children }) {
  useEffect(() => {
    // 动态导入，避免 SSR 问题
    if (typeof window !== 'undefined') {
      import('vhost').then(({ default: VHost }) => {
        const vhost = new VHost({ autoShow: true });
      });
    }
  }, []);

  return <>{children}</>;
}
```

## 📖 API 文档

### VHost 类

#### 构造函数

```javascript
new VHost(options)
```

**参数：**

- `options.debug` (boolean): 是否开启调试日志，默认 `true`
- `options.autoShow` (boolean): 是否自动显示悬浮按钮，默认 `false`
- `options.buttonPosition` (object): 按钮初始位置
  - `right` (number): 距离右边的距离，默认 `20`
  - `bottom` (number): 距离底部的距离，默认 `80`

#### 实例方法

##### show()

显示悬浮按钮

```javascript
vhost.show();
```

##### hide()

隐藏悬浮按钮

```javascript
vhost.hide();
```

##### isVisible()

检查悬浮按钮是否可见

```javascript
const visible = vhost.isVisible();
console.log(visible); // true 或 false
```

### 全局方法（仅浏览器环境）

当通过 `<script>` 标签引入时，会自动创建全局单例和便捷方法：

```javascript
// 全局单例实例
window.vHostInstance

// 便捷方法
window.showVHost()   // 显示
window.hideVHost()   // 隐藏
```

## 🔧 构建产物

vHost 提供多种格式的构建产物，适配不同的使用场景：

```
dist/
├── vhost.esm.js          # ES Module 格式
├── vhost.esm.min.js      # ES Module 压缩版
├── vhost.umd.js          # UMD 格式（Node.js 和浏览器）
├── vhost.umd.min.js      # UMD 压缩版
├── vhost.iife.js         # IIFE 格式（浏览器 <script> 标签）
└── vhost.iife.min.js     # IIFE 压缩版
```

## 💡 使用场景

### 仅在开发环境使用

```javascript
if (process.env.NODE_ENV === 'development') {
  import('vhost').then(({ default: VHost }) => {
    const vhost = new VHost({ autoShow: true });
  });
}
```

### 动态加载

```javascript
async function loadVHost() {
  const { default: VHost } = await import('vhost');
  const vhost = new VHost();
  vhost.show();
  return vhost;
}

// 使用
loadVHost();
```

### URL 参数控制

```javascript
import VHost from 'vhost';

const vhost = new VHost();

// 通过 URL 参数控制显示
// 例如: https://example.com?vhost=1
if (new URLSearchParams(location.search).get('vhost') === '1') {
  vhost.show();
}
```

## 🌟 特性

- ✅ 类似 vConsole 的使用方式
- ✅ 支持 ES Module、UMD、IIFE 多种格式
- ✅ 移动端拖拽优化
- ✅ 支持快速切换 Host/IP
- ✅ 自动保存配置
- ✅ 支持键盘快捷键（ESC 关闭）
- ✅ SPA 路由监听
- ✅ TypeScript 类型支持（计划中）

## 📦 发布到 npm

```bash
# 构建
npm run build

# 发布
npm publish
```

## 🔗 与 vConsole 的对比

| 特性 | vHost | vConsole |
|------|-------|----------|
| 使用方式 | `import VHost from 'vhost'; new VHost()` | `import VConsole from 'vconsole'; new VConsole()` |
| 构建格式 | ESM, UMD, IIFE | ESM, UMD |
| 主要功能 | Host/IP 切换 | 调试控制台 |
| 移动端优化 | ✅ | ✅ |
| 自动保存 | ✅ | ✅ |
| TypeScript | 计划中 | ✅ |

## 📄 License

MIT

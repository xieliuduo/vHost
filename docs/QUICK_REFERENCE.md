# vHost - 快速参考卡片 📇

## 🎯 像 vConsole 一样使用

### 最简单的使用方式

```javascript
import VHost from 'vhost';
new VHost();
```

就这么简单！ 🎉

---

## 📦 安装

```bash
npm install vhost
```

---

## 🔥 所有使用方式

### 1️⃣ ES Module（推荐）

```javascript
import VHost from 'vhost';

const vhost = new VHost();
vhost.show();
```

### 2️⃣ 带配置选项

```javascript
import VHost from 'vhost';

const vhost = new VHost({
  debug: true,              // 调试日志
  autoShow: true,           // 自动显示
  buttonPosition: {         // 按钮位置
    right: 20,
    bottom: 80
  }
});
```

### 3️⃣ HTML 中使用

```html
<script src="node_modules/vhost/dist/vhost.iife.min.js"></script>
<script>
  const vhost = new VHost();
  vhost.show();
</script>
```

### 4️⃣ CDN

```html
<script src="https://unpkg.com/vhost/dist/vhost.iife.min.js"></script>
<script>
  const vhost = new VHost();
  vhost.show();
</script>
```

### 5️⃣ React

```jsx
import { useEffect } from 'react';
import VHost from 'vhost';

function App() {
  useEffect(() => {
    const vhost = new VHost({ autoShow: true });
    return () => vhost.hide();
  }, []);
  
  return <div>Your App</div>;
}
```

### 6️⃣ Vue 3

```vue
<script setup>
import { onMounted } from 'vue';
import VHost from 'vhost';

onMounted(() => {
  new VHost({ autoShow: true });
});
</script>
```

### 7️⃣ Next.js

```jsx
'use client';

import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      import('vhost').then(({ default: VHost }) => {
        new VHost({ autoShow: true });
      });
    }
  }, []);
  
  return <div>Your App</div>;
}
```

---

## 🔧 API

### 构造函数

```javascript
new VHost(options)
```

**选项：**
- `debug` (boolean) - 调试日志，默认 `true`
- `autoShow` (boolean) - 自动显示，默认 `false`
- `buttonPosition` (object) - 按钮位置，默认 `{ right: 20, bottom: 80 }`

### 实例方法

```javascript
vhost.show()       // 显示悬浮按钮
vhost.hide()       // 隐藏悬浮按钮
vhost.isVisible()  // 检查是否可见
```

### 全局方法（浏览器）

```javascript
window.VHost              // VHost 类
window.vHostInstance      // 默认单例
window.showVHost()        // 显示按钮
window.hideVHost()        // 隐藏按钮
```

---

## 🏗️ 构建

```bash
# 安装依赖
npm install

# 构建（生成 6 个文件）
npm run build

# 监听模式（开发用）
npm run dev
```

### 构建产物

```
dist/
├── vhost.esm.js          # ES Module
├── vhost.esm.min.js      # ES Module（压缩）
├── vhost.umd.js          # UMD
├── vhost.umd.min.js      # UMD（压缩）
├── vhost.iife.js         # IIFE（浏览器）
└── vhost.iife.min.js     # IIFE（压缩）
```

---

## 💡 常见用法

### 仅在开发环境使用

```javascript
if (process.env.NODE_ENV === 'development') {
  import('vhost').then(({ default: VHost }) => {
    new VHost({ autoShow: true });
  });
}
```

### URL 参数控制

```javascript
import VHost from 'vhost';

const vhost = new VHost();

if (new URLSearchParams(location.search).get('vhost') === '1') {
  vhost.show();
}

// 使用：https://example.com?vhost=1
```

### 动态加载

```javascript
async function loadVHost() {
  const { default: VHost } = await import('vhost');
  const vhost = new VHost();
  vhost.show();
}

loadVHost();
```

---

## ✨ 与 vConsole 对比

| 特性 | vHost | vConsole |
|------|-------|----------|
| 使用方式 | `import VHost from 'vhost'` | `import VConsole from 'vconsole'` |
| 实例化 | `new VHost()` | `new VConsole()` |
| 主要功能 | Host/IP 切换 | 调试控制台 |
| 构建格式 | ESM, UMD, IIFE | ESM, UMD |
| 移动端优化 | ✅ | ✅ |

---

## 📚 更多文档

- [README.md](../README.md) - 完整文档
- [VCONSOLE_STYLE_USAGE.md](VCONSOLE_STYLE_USAGE.md) - 详细使用指南
- [OPTIMIZATION_SUMMARY.md](OPTIMIZATION_SUMMARY.md) - 优化总结
- [vconsole-style.js](../examples/vconsole-style.js) - 代码示例
- [vconsole-demo.html](../examples/vconsole-demo.html) - HTML 演示

---

Made with ❤️ | 2026

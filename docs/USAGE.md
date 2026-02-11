# vHost 使用指南

## 📦 引入方式

```html
<!-- 在 HTML 中引入 -->
<script src="path/to/vhost.js"></script>
```

引入后，vHost 会自动创建全局实例 `window.vHostInstance`。

## 🚀 基础使用

### 自动显示（推荐）

vHost 会在以下情况下自动显示悬浮按钮：

```javascript
// 方式 1: 开发环境自动显示
process.env.NODE_ENV === 'development'
process.env.VUE_APP_DEPLOYMENT_ENV === 'test'

// 方式 2: URL 参数强制显示
https://your-app.com?vhost=1

// 方式 3: localStorage 开关
localStorage.setItem('__vhost_force_open__', '1');
```

### 手动控制显示/隐藏

#### 使用全局实例

```javascript
// 显示悬浮按钮
window.vHostInstance.show();

// 隐藏悬浮按钮
window.vHostInstance.hide();

// 检查是否可见
const isVisible = window.vHostInstance.isVisible();
console.log('按钮可见:', isVisible);
```

#### 使用便捷方法

```javascript
// 显示
window.showVHost();

// 隐藏
window.hideVHost();
```

## 🎯 高级用法

### 根据自定义条件显示

```javascript
// 示例 1: 只在特定域名显示
if (location.hostname.includes('test') || location.hostname === 'localhost') {
  window.vHostInstance.show();
}

// 示例 2: 根据用户权限显示
if (window.currentUser && window.currentUser.isDeveloper) {
  window.vHostInstance.show();
}

// 示例 3: 根据 Cookie 显示
if (document.cookie.includes('debug_mode=1')) {
  window.vHostInstance.show();
}

// 示例 4: 特定时间段显示（如工作时间）
const hour = new Date().getHours();
if (hour >= 9 && hour <= 18) {
  window.vHostInstance.show();
}
```

### 结合框架使用

#### Vue 3

```javascript
// main.js
import { createApp } from 'vue';
import App from './App.vue';

const app = createApp(App);

// 在开发环境显示 vHost
if (import.meta.env.DEV) {
  window.vHostInstance?.show();
}

app.mount('#app');
```

#### React

```javascript
// index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

// 开发环境显示
if (process.env.NODE_ENV === 'development') {
  window.vHostInstance?.show();
}
```

#### 原生 JavaScript

```javascript
// 等待 vHost 加载完成
window.addEventListener('DOMContentLoaded', () => {
  // 可选：延迟显示，避免页面加载时的闪烁
  setTimeout(() => {
    if (window.vHostInstance && yourCustomCondition()) {
      window.vHostInstance.show();
    }
  }, 500);
});

function yourCustomCondition() {
  // 你的自定义逻辑
  return window.location.search.includes('debug');
}
```

### 动态切换

```javascript
// 添加一个隐藏的快捷键（例如：连续按 5 次 V 键）
let vPressCount = 0;
let vPressTimer = null;

document.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() === 'v') {
    vPressCount++;
    
    clearTimeout(vPressTimer);
    vPressTimer = setTimeout(() => {
      vPressCount = 0;
    }, 1000);
    
    if (vPressCount >= 5) {
      const isVisible = window.vHostInstance.isVisible();
      if (isVisible) {
        window.vHostInstance.hide();
        console.log('vHost 已隐藏');
      } else {
        window.vHostInstance.show();
        console.log('vHost 已显示');
      }
      vPressCount = 0;
    }
  }
});
```

### 与摇一摇功能结合（移动端）

```javascript
// 摇一摇显示/隐藏 vHost
if (window.DeviceMotionEvent) {
  let lastTime = 0;
  const threshold = 15; // 摇动阈值

  window.addEventListener('devicemotion', (e) => {
    const { x, y, z } = e.accelerationIncludingGravity;
    const acceleration = Math.sqrt(x * x + y * y + z * z);
    const currentTime = Date.now();

    if (acceleration > threshold && currentTime - lastTime > 1000) {
      lastTime = currentTime;
      
      // 切换显示状态
      if (window.vHostInstance.isVisible()) {
        window.vHostInstance.hide();
      } else {
        window.vHostInstance.show();
      }
    }
  });
}
```

## 🔧 控制台调试

在浏览器控制台中，你可以随时控制 vHost：

```javascript
// 显示
vHostInstance.show()

// 隐藏
vHostInstance.hide()

// 检查状态
vHostInstance.isVisible()

// 或使用便捷方法
showVHost()
hideVHost()
```

## 📝 最佳实践

### 1. 避免在生产环境自动显示

```javascript
// ❌ 不推荐：生产环境也显示
window.vHostInstance.show();

// ✅ 推荐：只在非生产环境显示
if (process.env.NODE_ENV !== 'production') {
  window.vHostInstance.show();
}
```

### 2. 提供用户手动控制

```javascript
// 在你的设置页面添加开关
document.getElementById('toggle-vhost')?.addEventListener('click', () => {
  if (window.vHostInstance.isVisible()) {
    window.vHostInstance.hide();
    localStorage.setItem('vhost_user_hidden', '1');
  } else {
    window.vHostInstance.show();
    localStorage.removeItem('vhost_user_hidden');
  }
});

// 页面加载时恢复用户偏好
window.addEventListener('DOMContentLoaded', () => {
  const userHidden = localStorage.getItem('vhost_user_hidden') === '1';
  if (!userHidden && isDevelopmentEnvironment()) {
    window.vHostInstance.show();
  }
});
```

### 3. 防止误触

```javascript
// 添加确认提示（可选）
function safeToggleVHost() {
  if (window.vHostInstance.isVisible()) {
    if (confirm('确定要隐藏 vHost 吗？')) {
      window.vHostInstance.hide();
    }
  } else {
    window.vHostInstance.show();
  }
}
```

## 🎨 自定义样式

虽然悬浮按钮的显示由 JavaScript 控制，但样式仍然可以通过修改源码自定义：

```javascript
// 在 vhost.js 的 injectStyles() 方法中修改
.vhost-btn {
  background: rgba(255,105,180,0.2);  // 修改背景色
  border-radius: 6px;                 // 修改圆角
  // ...其他样式
}
```

或者通过 JavaScript 动态修改：

```javascript
// 在显示后修改样式
window.vHostInstance.show();
const btn = document.querySelector('.vhost-btn');
if (btn) {
  btn.style.background = 'rgba(0, 255, 0, 0.3)';
  btn.textContent = '调试';
}
```

## 🐛 故障排查

### 按钮不显示

```javascript
// 1. 检查是否正确引入
console.log(window.VHost);        // 应该输出类定义
console.log(window.vHostInstance); // 应该输出实例

// 2. 手动显示
window.vHostInstance.show();

// 3. 检查是否被隐藏
console.log(window.vHostInstance.isVisible());
```

### 按钮显示但无法点击

检查是否有其他元素遮挡，vHost 的 `z-index` 为 99999。

```javascript
// 在控制台调整 z-index
document.querySelector('.vhost-btn').style.zIndex = '999999';
```

### 在某些框架中被删除

vHost 已内置 `MutationObserver` 监听，会自动恢复被删除的按钮。如果仍有问题：

```javascript
// 手动触发重新显示
window.vHostInstance.hide();
setTimeout(() => window.vHostInstance.show(), 100);
```

## 💡 小技巧

### 快速测试不同环境

```javascript
// 创建快捷按钮用于测试
const envs = {
  local: 'http://localhost:8080',
  dev: 'http://dev.example.com',
  test: 'http://test.example.com',
};

Object.keys(envs).forEach(env => {
  const btn = document.createElement('button');
  btn.textContent = env.toUpperCase();
  btn.onclick = () => location.href = envs[env] + location.pathname;
  document.body.appendChild(btn);
});

// 配合 vHost 使用，一键切换环境
```

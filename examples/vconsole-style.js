/**
 * vHost 使用示例 - 类似 vConsole 的使用方式
 * 
 * 展示如何在项目中使用 vHost
 */

// ========================================
// 方式 1: ES Module 导入（推荐）
// ========================================

// 默认导入
import VHost from 'vhost';

// 创建实例
const vhost = new VHost();

// 显示悬浮按钮
vhost.show();


// ========================================
// 方式 2: 带配置选项
// ========================================

import VHost from 'vhost';

const vhost = new VHost({
  debug: true,              // 开启调试日志
  autoShow: true,           // 自动显示悬浮按钮
  buttonPosition: {         // 自定义按钮位置
    right: 20,
    bottom: 80
  }
});

// 如果 autoShow 为 false，需要手动调用 show()
// vhost.show();


// ========================================
// 方式 3: 获取默认单例实例
// ========================================

import { getDefaultInstance } from 'vhost';

const vhost = getDefaultInstance();
vhost.show();


// ========================================
// 方式 4: 命名导入
// ========================================

import { VHost } from 'vhost';

const vhost = new VHost();
vhost.show();


// ========================================
// 方式 5: 在 HTML 中使用 <script> 标签
// ========================================

/*
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>vHost Demo</title>
</head>
<body>
  <h1>vHost Demo</h1>
  
  <!-- 引入构建后的 IIFE 版本 -->
  <script src="node_modules/vhost/dist/vhost.iife.min.js"></script>
  
  <script>
    // 方式 1: 使用全局变量
    const vhost = new VHost();
    vhost.show();
    
    // 方式 2: 使用默认单例
    window.vHostInstance.show();
    
    // 方式 3: 使用便捷方法
    showVHost();
  </script>
</body>
</html>
*/


// ========================================
// 方式 6: 在 React/Vue 项目中使用
// ========================================

/*
// React
import { useEffect } from 'react';
import VHost from 'vhost';

function App() {
  useEffect(() => {
    const vhost = new VHost({ autoShow: true });
    
    // 清理
    return () => {
      vhost.hide();
    };
  }, []);
  
  return <div>Your App</div>;
}

// Vue 3
import { onMounted, onUnmounted } from 'vue';
import VHost from 'vhost';

export default {
  setup() {
    let vhost;
    
    onMounted(() => {
      vhost = new VHost({ autoShow: true });
    });
    
    onUnmounted(() => {
      vhost?.hide();
    });
  }
}
*/


// ========================================
// API 使用示例
// ========================================

import VHost from 'vhost';

const vhost = new VHost();

// 显示悬浮按钮
vhost.show();

// 隐藏悬浮按钮
vhost.hide();

// 检查是否可见
const isVisible = vhost.isVisible();
console.log('VHost is visible:', isVisible);


// ========================================
// 条件加载（仅在开发环境使用）
// ========================================

if (process.env.NODE_ENV === 'development') {
  import('vhost').then(({ default: VHost }) => {
    const vhost = new VHost({ autoShow: true });
  });
}


// ========================================
// 动态导入
// ========================================

async function loadVHost() {
  const { default: VHost } = await import('vhost');
  const vhost = new VHost();
  vhost.show();
  return vhost;
}

// 使用
loadVHost().then(vhost => {
  console.log('VHost loaded:', vhost);
});

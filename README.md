# vHost 🎯

> 你的移动端调试神器！再也不用为了切换环境重新打包了 🎉  
> **像 vConsole 一样简单使用：`import VHost from 'vhost'; new VHost()`**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Made with ❤️](https://img.shields.io/badge/Made%20with-%E2%9D%A4%EF%B8%8F-ff69b4.svg)](https://github.com)

## 🚀 快速开始

```bash
# 安装
npm install vhost
```

```javascript
// 使用（类似 vConsole）
import VHost from 'vhost';

const vhost = new VHost();
vhost.show();
```

就这么简单！ 🎉

## 🤔 这是个啥？

还在为切换测试环境、本地环境、生产环境而疯狂修改配置文件、重新打包吗？  
还在为了测试一个 API 接口就要在控制台疯狂敲命令吗？  
还在羡慕 vConsole 那个可爱的小绿点吗？

**vHost** 来了！一个专为移动端 H5 开发者打造的「环境切换神器」。

想象一下：
- 👆 在手机屏幕上轻轻一点，就能从 `https://api.production.com` 切到 `http://localhost:8080`
- 🎨 粉色渐变毛玻璃效果的悬浮按钮，拖到哪儿都行
- ⚡️ 一秒切换协议、域名、端口，连刷新都帮你搞定
- 🎭 可以假装自己在调试线上问题，实际上在看本地代码（老板：？）

## ✨ 核心特性

### 🎪 三大调试模式

#### 1️⃣ **Host 模式** - 快速切换开发环境
```
协议选择：   [http] [https] 
Host/IP：    127.0.0.1
端口：       8080
           ↓
一键切换到 http://127.0.0.1:8080/your/current/path
```
完美适配场景：
- 本地开发 → 测试服务器
- WiFi 真机调试（局域网 IP）
- 多端口服务并行调试

#### 2️⃣ **URL 模式** - 精准跳转
直接输入完整 URL，想去哪就去哪！
```javascript
http://192.168.1.100:3000/debug?mock=true
// 输入即跳转，保留所有路径和参数
```

#### 3️⃣ **Setting 模式** - 低调行事
开发完了想藏起来？一键隐藏悬浮按钮，刷新页面就能恢复。
（产品经理：你这按钮怎么还在？
 开发：马上藏！*点点点*）

### 🎨 贴心设计

| 特性 | 说明 | 为什么贴心 |
|------|------|-----------|
| 🎯 **智能吸附** | 拖拽后自动贴边 | 不会挡住重要内容 |
| 💾 **位置记忆** | 记住你放的位置 | 下次打开还在熟悉的角落 |
| � **表单记忆** | 自动保存和恢复输入 | 无需重复填写相同的 Host |
| 🔒 **防删除保护** | MutationObserver 监听 | React/Vue 重渲染也删不掉 |
| 📱 **移动端优化** | 触摸事件 + 安全区域适配 | 刘海屏、挖孔屏完美支持 |
| ⌨️ **快捷键支持** | ESC 关闭面板 | 键盘党狂喜 |
| 🎭 **模态遮罩** | 毛玻璃背景虚化 | 高级感拉满 |
| 📋 **一键复制** | URL / User-Agent | 向测试同学甩链接必备 |
| 📋 **一键复制** | URL / User-Agent | 向测试同学甩链接必备 |

### 🛡️ 智能启动策略

vHost 使用方式 


```javascript
// 示例

import './utils/vhost';


//...


//  在dev环境使用
if (process.env.NODE_ENV == 'development' || process.env.VUE_APP_DEPLOYMENT_ENV == 'test') {
  new window.VHost();
}


//...

```

## 📖 使用方式

### 方式 1: ES Module 导入（推荐 - 类似 vConsole）

```javascript
import VHost from 'vhost';

// 创建实例
const vhost = new VHost();
vhost.show();

// 或带配置
const vhost = new VHost({
  debug: true,
  autoShow: true,
  buttonPosition: { right: 20, bottom: 80 }
});
```

### 方式 2: 在 HTML 中使用

```html
<!-- 通过 <script> 标签引入 -->
<script src="node_modules/vhost/dist/vhost.iife.min.js"></script>
<script>
  const vhost = new VHost();
  vhost.show();
</script>

<!-- 或使用 ES Module -->
<script type="module">
  import VHost from './node_modules/vhost/dist/vhost.esm.js';
  const vhost = new VHost();
  vhost.show();
</script>
```

### 方式 3: 在框架中使用

**React:**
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

**Vue 3:**
```vue
<script setup>
import { onMounted } from 'vue';
import VHost from 'vhost';

onMounted(() => {
  const vhost = new VHost({ autoShow: true });
});
</script>
```

### 方式 4: 使用全局单例（兼容旧版本）

vHost 会自动创建全局实例 `window.vHostInstance`，你可以：

#### 自动显示（默认行为）

vHost 在开发/测试环境会自动显示悬浮按钮：

```javascript
// 开发环境 - 自动显示
process.env.NODE_ENV === 'development'

// URL 参数强制显示
https://your-app.com?vhost=1

// localStorage 开关
localStorage.setItem('__vhost_force_open__', '1');
```

#### 手动控制显示

```javascript
// 显示悬浮按钮
window.vHostInstance.show();
// 或
window.showVHost();

// 隐藏悬浮按钮
window.vHostInstance.hide();
// 或
window.hideVHost();

// 检查是否可见
if (window.vHostInstance.isVisible()) {
  console.log('vHost 按钮正在显示');
}
```

#### 根据自定义条件显示

```javascript
// 只在特定条件下显示
if (location.hostname === 'localhost' || window.currentUser?.isDev) {
  window.vHostInstance.show();
}

// 结合框架
// Vue 3
if (import.meta.env.DEV) {
  window.vHostInstance?.show();
}

// React
if (process.env.NODE_ENV === 'development') {
  window.vHostInstance?.show();
}
```

## 🔧 API 文档

### 构造函数选项

```javascript
new VHost(options)
```

**参数：**

| 选项 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `debug` | boolean | `true` | 是否开启调试日志 |
| `autoShow` | boolean | `false` | 是否自动显示悬浮按钮 |
| `buttonPosition` | object | `{ right: 20, bottom: 80 }` | 悬浮按钮初始位置 |

**示例：**

```javascript
const vhost = new VHost({
  debug: true,
  autoShow: true,
  buttonPosition: {
    right: 20,
    bottom: 80
  }
});
```

### 实例方法

#### `show()`
显示悬浮按钮

```javascript
vhost.show();
```

#### `hide()`
隐藏悬浮按钮

```javascript
vhost.hide();
```

#### `isVisible()`
检查悬浮按钮是否可见

```javascript
const visible = vhost.isVisible();
console.log(visible); // true 或 false
```

### 全局方法（浏览器环境）

当通过 `<script>` 标签引入时，会自动创建以下全局对象和方法：

```javascript
window.VHost          // VHost 类
window.vHostInstance  // 默认单例实例
window.showVHost()    // 显示悬浮按钮的便捷方法
window.hideVHost()    // 隐藏悬浮按钮的便捷方法
```

#### 使用步骤

1️⃣ **引入脚本** - vHost 自动初始化

2️⃣ **控制显示** - 根据需要调用 `show()` / `hide()`

3️⃣ **点击悬浮按钮** - 打开调试面板

4️⃣ **切换环境** - 输入 Host/URL，点击「应用」

5️⃣ **自动跳转** - 搞定！🎉

**更多用法请查看** → [详细使用指南](docs/USAGE.md)

## 📖 使用场景


### 场景 1: 真机调试

```
电脑 IP：192.168.1.100
手机浏览器：https://mobile.example.com

打开 vHost → 输入 http://192.168.1.100:8080 → 手机访问电脑本地服务
```

### 场景 2: 环境切换

```
开发环境：http://dev-api.com
测试环境：http://test-api.com
预发环境：http://pre-api.com

一个按钮，三秒切换，告别重新打包！
```


## 🎯 代码解析

### 核心设计思路

**vHost** 采用了「非侵入式」设计理念，整个工具是一个自执行的 IIFE（立即执行函数表达式），通过以下方式保证稳定性：

#### 1. 单例模式
```javascript
if (window.VHost) return; // 防止重复初始化
```

#### 2. 健壮性
```javascript
observeBody() {
  // 使用 MutationObserver 监听 DOM 变化
  // 如果悬浮按钮被框架删除，自动重新添加
  const observer = new MutationObserver(() => {
    if (!document.body.contains(this.floatingButton)) {
      document.body.appendChild(this.floatingButton);
    }
  });
}
```

框架重渲染？不存在的！React 18 并发模式？照样扛得住！

#### 3. 事件隔离
```javascript
panel.addEventListener('click', (e) => {
  e.stopPropagation(); // 阻止事件冒泡，不影响页面其他逻辑
});
```

再复杂的页面也不会和 vHost 打架。

#### 4. 移动端优化
```javascript
onDragMove(e) {
  const touch = e.touches[0]; // 触摸事件
  e.preventDefault(); // 防止页面滚动
  // 拖拽逻辑...
}
```

#### 5. 智能吸附算法
```javascript
onDragEnd() {
  const leftDist = rect.left;
  const rightDist = window.innerWidth - rect.right;
  // 自动吸附到最近的边缘
  if (leftDist < rightDist) {
    this.floatingButton.style.left = '10px';
  } else {
    this.floatingButton.style.right = '10px';
  }
}
```

松手即吸附，整整齐齐。

#### 6. SPA 路由监听
```javascript
hookSPA() {
  const pushState = history.pushState;
  history.pushState = function(...args) {
    const result = pushState.apply(this, args);
    self.onRouteChange(args[2]); // 路由变化时更新面板信息
    return result;
  };
}
```

Vue Router、React Router 都能完美监听。

#### 7. 优雅降级
```javascript
shouldEnable() {
  try {
    // 检测环境...
  } catch (e) {
    return true; // 报错也要优雅地活下去
  }
}
```

### 技术亮点

🎨 **CSS 黑科技**
- `backdrop-filter: blur(8px)` - 毛玻璃背景虚化
- `safe-area-inset-top` - 刘海屏适配
- `transition` + `transform` - 丝滑动画

📱 **移动端适配**
- Touch Events（touchstart/touchmove/touchend）
- `-webkit-overflow-scrolling: touch` - iOS 惯性滚动
- `font-size: 16px` - 防止 iOS 自动放大输入框

🔒 **健壮性设计**
- 位置越界检测
- URL 合法性验证
- 事件委托 + stopPropagation
- MutationObserver 自我修复

💾 **智能表单记忆**
- 自动保存用户输入到 localStorage
- 页面刷新后自动恢复表单数据
- 保存内容：协议、Host、端口、完整 URL
- 无需重复输入，提升开发效率

### Public API

vHost 提供了简洁的公共 API，方便你完全控制悬浮按钮的显示：

#### 全局实例

```javascript
window.vHostInstance  // VHost 单例实例
```

#### 实例方法

```javascript
// 显示悬浮按钮
vHostInstance.show()

// 隐藏悬浮按钮
vHostInstance.hide()

// 检查是否可见
vHostInstance.isVisible()  // 返回 boolean
```

#### 便捷方法

```javascript
// 全局快捷方法（推荐）
window.showVHost()  // 等同于 vHostInstance.show()
window.hideVHost()  // 等同于 vHostInstance.hide()
```

#### 使用示例

```javascript
// 场景 1: 条件显示
if (userRole === 'developer') {
  window.showVHost();
}

// 场景 2: 快捷键切换
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.key === 'd') {
    if (vHostInstance.isVisible()) {
      vHostInstance.hide();
    } else {
      vHostInstance.show();
    }
  }
});

// 场景 3: 延迟显示
setTimeout(() => {
  window.showVHost();
}, 2000);

// 场景 4: 框架集成
// Vue 3
if (import.meta.env.DEV) {
  window.vHostInstance?.show();
}
```

详细文档：[完整使用指南](docs/USAGE.md)

## 🛠️ 开发

```bash
# 克隆项目
git clone https://github.com/your-username/vHost.git

# 这是一个纯前端工具，无需构建！
# 直接在 HTML 中引入 src/vhost.js 即可

# 在你的项目中测试
<script src="path/to/vhost.js"></script>
<script>new VHost();</script>
```

## 📁 项目结构

```
vHost/
├── src/
│   └── vhost.js          # 核心代码（单文件，开箱即用）
├── LICENSE               # MIT 许可证
├── README.md            # 你正在看的这个
└── CHANGELOG.md         # 版本历史
```

**极简设计**：一个文件搞定所有功能，拿来即用！

## 🎓 FAQ

### Q: 为什么生产环境不显示？
A: vHost 默认只在开发/测试环境自动显示。你可以通过以下方式手动控制：
```javascript
// 方式 1: 手动显示
window.vHostInstance.show();

// 方式 2: URL 参数
?vhost=1

// 方式 3: localStorage
localStorage.setItem('__vhost_force_open__', '1');
```

### Q: 悬浮按钮能自定义样式吗？
A: 当然！打开 `vhost.js`，在 `injectStyles()` 方法中修改 `.vhost-btn` 的样式即可。

### Q: 支持 PC 端吗？
A: 支持！虽然是为移动端优化的，但 PC 端一样能用（支持 ESC 键关闭哦）。

### Q: 会影响页面性能吗？
A: 几乎不会！vHost 使用事件委托 + stopPropagation，不会干扰原有逻辑。MutationObserver 也只监听 body 的直接子节点。

### Q: 如何隐藏/显示悬浮按钮？
A: 提供了多种方式：
```javascript
// 方式 1: Public API（推荐）
window.vHostInstance.hide();   // 隐藏
window.vHostInstance.show();   // 显示

// 方式 2: 便捷方法
window.hideVHost();
window.showVHost();

// 方式 3: 面板内的「Setting」标签
// 点击「关闭悬浮按钮」
```

### Q: 能和 vConsole / Eruda 一起用吗？
A: 完全可以！它们各司其职，井水不犯河水。

### Q: 表单数据会自动保存吗？
A: 是的！每次点击「应用」按钮后，vHost 会自动保存你输入的内容：
```javascript
// 自动保存的内容
- 选择的协议（HTTP/HTTPS）
- 输入的 Host/IP
- 端口号
- 完整的 URL

// 下次打开面板时自动恢复
// 无需重复输入，非常方便！
```

### Q: 如何清除保存的表单数据？
A: 可以通过以下方式清除：
```javascript
// 方式 1: 控制台
localStorage.removeItem('__vhost_form_data__');

// 方式 2: 清除浏览器数据
// 清除 localStorage 会同时清除保存的表单数据
```

## 💡 进阶技巧

### 技巧 1: 快速切换多个环境

在控制台预设环境变量：

```javascript
// 预设常用环境
window.__vhost_presets__ = {
  local: 'http://localhost:8080',
  dev: 'http://dev-api.example.com',
  test: 'http://test-api.example.com',
  pre: 'http://pre-api.example.com',
};

// 一键切换（可以封装成快捷按钮）
function switchEnv(env) {
  location.href = window.__vhost_presets__[env] + location.pathname;
}
```

### 技巧 2: 与 Mock 服务结合

```javascript
// 切换到本地 Mock 服务
打开 vHost → 输入 http://localhost:3000 → 应用
// 配合 json-server / Mock.js 等工具，完美！
```

### 技巧 3: 抓包调试

```
1. 启动 Charles / Fiddler
2. 配置手机代理到电脑 IP
3. 用 vHost 切换到内网 IP（如 192.168.1.100:8080）
4. 同时看到请求 + 本地代码，双倍快乐！
```

小吐槽：Charles 在手机上配置代理有时比写业务代码还费劲，尤其是证书和 Wi-Fi 切换那一套。

## 🐛 已知问题

### iOS Safari 输入框问题
iOS Safari 可能会自动放大输入框。已通过 `font-size: 16px` 规避。

### 某些框架的 SPA 监听失效
部分使用了自定义路由实现的框架（如微信小程序 H5），可能监听不到路由变化。  
**解决方案**：手动刷新面板或使用「URL 模式」直接跳转。

## 🌟 贡献

发现 Bug？有好点子？欢迎：

- 🐛 [提交 Issue](https://github.com/your-username/vHost/issues)
- 🎉 [发起 Pull Request](https://github.com/your-username/vHost/pulls)
- ⭐️ 给项目点个 Star（这是最好的鼓励！）

## 🏗️ 构建与发布

### 开发

```bash
# 安装依赖
npm install

# 构建（生成多种格式）
npm run build

# 监听模式（开发时使用）
npm run dev
```

### 构建产物

运行 `npm run build` 后会生成以下文件：

```
dist/
├── vhost.esm.js          # ES Module 格式
├── vhost.esm.min.js      # ES Module 压缩版
├── vhost.umd.js          # UMD 格式（Node.js 和浏览器）
├── vhost.umd.min.js      # UMD 压缩版
├── vhost.iife.js         # IIFE 格式（浏览器 <script> 标签）
└── vhost.iife.min.js     # IIFE 压缩版
```

### 发布到 npm

```bash
# 发布前会自动构建
npm publish
```

**package.json 配置说明：**

```json
{
  "main": "dist/vhost.umd.js",      // CommonJS 入口
  "module": "dist/vhost.esm.js",    // ES Module 入口
  "browser": "dist/vhost.iife.js",  // 浏览器入口
  "exports": {
    ".": {
      "import": "./dist/vhost.esm.js",
      "require": "./dist/vhost.umd.js",
      "browser": "./dist/vhost.iife.js"
    }
  }
}
```

## 📜 开源协议

[MIT](LICENSE) © 2026

**意味着**：随便用、随便改、随便分享，唯一要求是保留原作者信息 😊

## 🙏 致谢

灵感来源：
- [vConsole](https://github.com/Tencent/vConsole) - 腾讯出品的移动端调试工具
- [Eruda](https://github.com/liriliri/eruda) - 轻量级调试面板

特别感谢所有为前端开发体验做出贡献的开发者们！

---

<div align="center">
  
**如果 vHost 帮到了你，不妨给个 Star ⭐️**

让更多开发者告别「改代码-打包-上传-预览」的痛苦循环！

Made with ❤️ by developers, for developers

</div>

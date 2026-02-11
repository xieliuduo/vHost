# 更新日志

本文档记录项目的所有重要变更。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)，
版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

## [Unreleased]

### 待添加
- 更多的主机管理功能
- 配置文件支持
- CLI 命令行工具
- 性能监控

## [2.0.0] - 2026-02-11

### 💥 重大变更
- **自动实例化**：vHost 现在自动创建全局实例 `window.vHostInstance`
- **Public API**：悬浮按钮显示/隐藏完全由用户控制
- **移除自动判断**：不再通过内部 `shouldEnable()` 自动决定是否显示，交由用户自定义

### ✨ 新增
- `show()` - 显示悬浮按钮（Public API）
- `hide()` - 隐藏悬浮按钮（Public API）
- `isVisible()` - 检查按钮是否可见（Public API）
- `window.showVHost()` - 全局便捷方法
- `window.hideVHost()` - 全局便捷方法
- 自动显示逻辑（IIFE）：在开发环境自动调用 `show()`，保持向后兼容
- **💾 表单记忆功能**：自动保存和恢复用户输入
  - 点击「应用」前自动保存表单数据到 localStorage
  - 打开面板时自动恢复上次输入的值
  - 保存内容：协议、Host/IP、端口、完整 URL
  - 数据存储 Key: `__vhost_form_data__`

### 🔧 优化
- 初始化逻辑优化：核心初始化与按钮显示分离
- 改进 `observeBody()`：只在按钮可见时监听 DOM 变化
- 更好的状态管理：新增 `initialized` 和 `buttonVisible` 状态标记
- 改进 `closeFloatingButton()`：现在调用 `hide()` 方法
- 新增 `saveFormData()` - 保存表单数据到 localStorage
- 新增 `restoreFormData()` - 从 localStorage 恢复表单数据

### 📝 文档
- 新增 [完整使用指南](docs/USAGE.md)
- 更新 README.md，添加 Public API 说明
- 更新 FAQ，补充显示/隐藏相关问题

### 🎯 使用示例

```javascript
// 旧版本（1.x）- 自动显示，用户无法控制
new VHost(); // 自动判断环境并显示

// 新版本（2.x）- 自动实例化，用户完全控制
// 实例已自动创建为 window.vHostInstance

// 根据自定义条件显示
if (yourCondition()) {
  window.vHostInstance.show();
}

// 隐藏
window.vHostInstance.hide();

// 便捷方法
window.showVHost();
window.hideVHost();
```

### ⚠️ 向后兼容
虽然是重大版本更新，但保持了向后兼容：
- 开发/测试环境仍会自动显示（通过 autoShow IIFE 实现）
- URL 参数 `?vhost=1` 仍然有效
- localStorage `__vhost_force_open__` 仍然有效

## [1.0.0] - 2026-02-10

### 新增
- 初始化项目结构
- VHost 核心类实现
- 虚拟主机的增删改查功能
- 配置验证工具
- 日志记录工具
- 完整的单元测试
- API 文档
- 使用示例

### 特性
- 支持虚拟主机管理
- 主机名和 IP 验证
- 灵活的日志系统
- ES Module 支持

# 表单记忆功能测试指南

## 功能说明

vHost 现在会自动保存和恢复你在表单中输入的内容，无需每次都重新输入。

## 测试步骤

### 1. 基础保存和恢复

1. 打开 `examples/form-memory.html` 或任何包含 vHost 的页面
2. 点击悬浮按钮打开面板
3. 在「Host」标签下输入：
   - Protocol: 选择 `http` 或 `https`
   - Host/IP: 输入 `localhost` 或 `127.0.0.1`
   - Port: 输入 `8080`
4. **不要点击「应用」**，直接关闭面板
5. 再次打开面板，检查输入框是否为空（应该为空，因为还没保存）

### 2. 保存数据

1. 重新输入上述内容
2. 点击「应用」按钮
3. 页面会尝试跳转（如果 localhost:8080 不存在会失败，这没关系）
4. 打开浏览器控制台，输入：
   ```javascript
   localStorage.getItem('__vhost_form_data__')
   ```
5. 应该能看到类似这样的 JSON 字符串：
   ```json
   {"protocol":"http:","host":"localhost","port":"8080","fullUrl":"","savedAt":1707638400000}
   ```

### 3. 恢复数据

1. 刷新页面（F5 或 Cmd+R）
2. 打开 vHost 面板
3. ✅ 检查：之前输入的 `localhost` 和 `8080` 应该自动填充到输入框中
4. 协议按钮（http/https）也应该显示你之前选择的状态

### 4. URL 模式测试

1. 切换到「URL」标签
2. 输入完整 URL，例如：`http://192.168.1.100:3000/debug?test=1`
3. 点击「应用」按钮（页面会尝试跳转）
4. 刷新页面后再次打开面板
5. ✅ 检查：URL 输入框应该自动填充为 `http://192.168.1.100:3000/debug?test=1`

### 5. 数据持久性测试

1. 输入一些数据并点击「应用」
2. 完全关闭浏览器
3. 重新打开浏览器，访问同一页面
4. 打开 vHost 面板
5. ✅ 检查：数据应该仍然存在

### 6. 多次覆盖测试

1. 输入 `localhost:8080`，点击「应用」
2. 刷新页面，打开面板，应该看到 `localhost:8080`
3. 修改为 `127.0.0.1:3000`，点击「应用」
4. 刷新页面，打开面板
5. ✅ 检查：应该看到最新的 `127.0.0.1:3000`（旧数据已被覆盖）

## 预期行为

### ✅ 应该发生的事情

- 点击「应用」按钮后，表单数据自动保存
- 刷新页面后打开面板，数据自动恢复
- 每次点击「应用」会覆盖之前保存的数据
- 数据在浏览器关闭后依然存在（localStorage 持久化）
- Host 和 URL 两个标签的数据都会保存

### ❌ 不应该发生的事情

- 未点击「应用」就关闭面板，数据不应该被保存
- 跨域名访问时不应该能读取到其他域名保存的数据
- 清除浏览器数据后，保存的表单数据应该被清除

## 调试命令

### 查看保存的数据

```javascript
// 查看原始数据
localStorage.getItem('__vhost_form_data__')

// 格式化查看
JSON.parse(localStorage.getItem('__vhost_form_data__'))
```

### 手动设置数据

```javascript
const testData = {
  protocol: 'https:',
  host: 'test.example.com',
  port: '443',
  fullUrl: 'https://test.example.com:443/api',
  savedAt: Date.now()
};
localStorage.setItem('__vhost_form_data__', JSON.stringify(testData));
```

### 清除数据

```javascript
localStorage.removeItem('__vhost_form_data__')
```

### 查看所有 vHost 相关的 localStorage 数据

```javascript
Object.keys(localStorage)
  .filter(key => key.includes('vhost'))
  .forEach(key => {
    console.log(key + ':', localStorage.getItem(key));
  });
```

## 常见问题

### Q: 为什么数据没有保存？
A: 确保你点击了「应用」按钮。只有点击应用才会触发保存逻辑。

### Q: 为什么数据没有恢复？
A: 检查以下几点：
1. 是否在同一域名下？
2. 浏览器是否禁用了 localStorage？
3. 是否清除了浏览器数据？

### Q: 数据保存在哪里？
A: 保存在浏览器的 localStorage 中，Key 为 `__vhost_form_data__`。

### Q: 数据会过期吗？
A: 不会。localStorage 数据永久有效，除非手动清除或清除浏览器数据。

## 自动化测试（可选）

如果想编写自动化测试，可以使用以下代码：

```javascript
// 测试保存功能
function testSaveFormData() {
  const vhost = window.vHostInstance;
  
  // 1. 清除旧数据
  localStorage.removeItem('__vhost_form_data__');
  
  // 2. 设置表单值
  document.querySelector('.vhost-host').value = 'localhost';
  document.querySelector('.vhost-port').value = '8080';
  
  // 3. 触发保存
  vhost.saveFormData();
  
  // 4. 验证
  const saved = JSON.parse(localStorage.getItem('__vhost_form_data__'));
  console.assert(saved.host === 'localhost', 'Host should be localhost');
  console.assert(saved.port === '8080', 'Port should be 8080');
  
  console.log('✅ 保存功能测试通过');
}

// 测试恢复功能
function testRestoreFormData() {
  const vhost = window.vHostInstance;
  
  // 1. 设置测试数据
  const testData = {
    protocol: 'https:',
    host: 'test.com',
    port: '443',
    fullUrl: '',
    savedAt: Date.now()
  };
  localStorage.setItem('__vhost_form_data__', JSON.stringify(testData));
  
  // 2. 清空表单
  document.querySelector('.vhost-host').value = '';
  document.querySelector('.vhost-port').value = '';
  
  // 3. 触发恢复
  vhost.restoreFormData();
  
  // 4. 验证
  const hostValue = document.querySelector('.vhost-host').value;
  const portValue = document.querySelector('.vhost-port').value;
  console.assert(hostValue === 'test.com', 'Host should be restored to test.com');
  console.assert(portValue === '443', 'Port should be restored to 443');
  
  console.log('✅ 恢复功能测试通过');
}

// 运行测试
testSaveFormData();
testRestoreFormData();
```

## 演示页面

访问 `examples/form-memory.html` 查看完整的交互式演示。

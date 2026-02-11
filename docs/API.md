# API 文档

## 核心类

### VHost

虚拟主机管理器的主类。

#### 构造函数

```javascript
new VHost(config)
```

**参数：**
- `config` (Object) - 配置对象
  - `name` (string) - 虚拟主机名称（默认: 'default'）
  - `port` (number) - 端口号（默认: 3000）
  - `options` (Object) - 其他选项

**示例：**
```javascript
const vhost = new VHost({
  name: 'my-vhost',
  port: 8080,
});
```

#### 方法

##### `async init()`

初始化虚拟主机管理器。

**返回值：** `Promise<void>`

##### `addHost(hostname, config)`

添加一个虚拟主机。

**参数：**
- `hostname` (string) - 主机名
- `config` (Object) - 主机配置

**返回值：** `boolean` - 是否成功添加

**示例：**
```javascript
vhost.addHost('example.com', { port: 3000, root: '/var/www' });
```

##### `removeHost(hostname)`

删除一个虚拟主机。

**参数：**
- `hostname` (string) - 主机名

**返回值：** `boolean` - 是否成功删除

##### `getHost(hostname)`

获取虚拟主机配置。

**参数：**
- `hostname` (string) - 主机名

**返回值：** `Object|null` - 主机配置或 null

##### `getAllHosts()`

获取所有虚拟主机。

**返回值：** `Map` - 所有主机的 Map

##### `clear()`

清除所有虚拟主机。

##### `async destroy()`

销毁虚拟主机管理器实例。

**返回值：** `Promise<void>`

---

## 工具函数

### createVHost(config)

创建 VHost 实例的工厂函数。

**参数：**
- `config` (Object) - 配置对象

**返回值：** `VHost` - VHost 实例

**示例：**
```javascript
import { createVHost } from 'vhost';

const vhost = createVHost({ name: 'my-vhost' });
```

---

## 验证器

### validateConfig(config)

验证配置对象。

**参数：**
- `config` (Object) - 要验证的配置

**返回值：** `Object` - 验证后的配置

**抛出：** `Error` - 如果配置无效

### validateHostname(hostname)

验证主机名格式。

**参数：**
- `hostname` (string) - 主机名

**返回值：** `boolean` - 是否有效

### validateIP(ip)

验证 IPv4 地址格式。

**参数：**
- `ip` (string) - IP 地址

**返回值：** `boolean` - 是否有效

---

## Logger

### logger

全局日志记录器实例。

#### 方法

##### `setLevel(level)`

设置日志级别。

**参数：**
- `level` (string) - 日志级别（'ERROR', 'WARN', 'INFO', 'DEBUG'）

##### `error(...args)` / `warn(...args)` / `info(...args)` / `debug(...args)`

记录不同级别的日志消息。

**示例：**
```javascript
import { logger } from 'vhost';

logger.setLevel('DEBUG');
logger.info('Application started');
logger.debug('Debug information');
```

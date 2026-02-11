/**
 * vHost - Virtual Host Management Utility
 * @module vhost
 */

import VHost, { getDefaultInstance } from './vhost.js';

/**
 * 默认导出 VHost 类（类似 vConsole 的使用方式）
 * 
 * @example
 * // ES Module 方式
 * import VHost from 'vhost';
 * const vhost = new VHost();
 * vhost.show();
 * 
 * @example
 * // 带配置选项
 * import VHost from 'vhost';
 * const vhost = new VHost({
 *   debug: true,
 *   autoShow: true,
 *   buttonPosition: { right: 20, bottom: 80 }
 * });
 */
export default VHost;

/**
 * 命名导出
 */
export { VHost, getDefaultInstance };

/**
 * 兼容旧的使用方式
 */
export { validateConfig } from './utils/validator.js';


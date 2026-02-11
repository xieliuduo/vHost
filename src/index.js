/**
 * vHost - Virtual Host Management Utility
 * @module vhost
 */

import { VHost } from './vhost.js';
import { logger } from './utils/logger.js';
import { validateConfig } from './utils/validator.js';

/**
 * Creates a new VHost instance
 * @param {Object} config - Configuration object
 * @returns {VHost} VHost instance
 */
export function createVHost(config = {}) {
  const validatedConfig = validateConfig(config);
  return new VHost(validatedConfig);
}

/**
 * Export all modules
 */
export { VHost } from './vhost.js';
export { logger } from './utils/logger.js';
export { validateConfig } from './utils/validator.js';

/**
 * Default export
 */
export default {
  createVHost,
  VHost,
  logger,
  validateConfig,
};

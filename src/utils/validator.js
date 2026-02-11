/**
 * Configuration validator utility
 */

/**
 * Validate configuration object
 * @param {Object} config - Configuration to validate
 * @returns {Object} Validated configuration
 * @throws {Error} If configuration is invalid
 */
export function validateConfig(config) {
  if (!config || typeof config !== 'object') {
    throw new Error('Configuration must be an object');
  }

  const validated = { ...config };

  // Validate name
  if (validated.name !== undefined && typeof validated.name !== 'string') {
    throw new Error('Configuration name must be a string');
  }

  // Validate port
  if (validated.port !== undefined) {
    const port = Number(validated.port);
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
      throw new Error('Port must be an integer between 1 and 65535');
    }
    validated.port = port;
  }

  return validated;
}

/**
 * Validate hostname
 * @param {string} hostname - Hostname to validate
 * @returns {boolean} True if valid
 */
export function validateHostname(hostname) {
  if (!hostname || typeof hostname !== 'string') {
    return false;
  }

  const hostnameRegex = /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  return hostnameRegex.test(hostname);
}

/**
 * Validate IP address
 * @param {string} ip - IP address to validate
 * @returns {boolean} True if valid
 */
export function validateIP(ip) {
  if (!ip || typeof ip !== 'string') {
    return false;
  }

  const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
  if (!ipv4Regex.test(ip)) {
    return false;
  }

  const parts = ip.split('.');
  return parts.every(part => {
    const num = parseInt(part, 10);
    return num >= 0 && num <= 255;
  });
}

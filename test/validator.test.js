/**
 * Tests for validator utility
 */

import { describe, it } from 'node:test';
import assert from 'node:assert';
import { validateConfig, validateHostname, validateIP } from '../src/utils/validator.js';

describe('Validator', () => {
  describe('validateConfig()', () => {
    it('should validate a valid config', () => {
      const config = { name: 'test', port: 3000 };
      const result = validateConfig(config);
      assert.deepStrictEqual(result, config);
    });

    it('should throw error for non-object config', () => {
      assert.throws(() => {
        validateConfig(null);
      }, /Configuration must be an object/);
    });

    it('should throw error for invalid name type', () => {
      assert.throws(() => {
        validateConfig({ name: 123 });
      }, /Configuration name must be a string/);
    });

    it('should throw error for invalid port', () => {
      assert.throws(() => {
        validateConfig({ port: 'invalid' });
      }, /Port must be an integer between 1 and 65535/);
    });

    it('should throw error for port out of range', () => {
      assert.throws(() => {
        validateConfig({ port: 70000 });
      }, /Port must be an integer between 1 and 65535/);
    });

    it('should convert string port to number', () => {
      const result = validateConfig({ port: '8080' });
      assert.strictEqual(result.port, 8080);
    });
  });

  describe('validateHostname()', () => {
    it('should validate correct hostname', () => {
      assert.strictEqual(validateHostname('example.com'), true);
      assert.strictEqual(validateHostname('sub.example.com'), true);
      assert.strictEqual(validateHostname('my-site.example.com'), true);
    });

    it('should reject invalid hostname', () => {
      assert.strictEqual(validateHostname(''), false);
      assert.strictEqual(validateHostname(null), false);
      assert.strictEqual(validateHostname(123), false);
      assert.strictEqual(validateHostname('-invalid.com'), false);
      assert.strictEqual(validateHostname('invalid-.com'), false);
    });
  });

  describe('validateIP()', () => {
    it('should validate correct IPv4 address', () => {
      assert.strictEqual(validateIP('192.168.1.1'), true);
      assert.strictEqual(validateIP('127.0.0.1'), true);
      assert.strictEqual(validateIP('0.0.0.0'), true);
      assert.strictEqual(validateIP('255.255.255.255'), true);
    });

    it('should reject invalid IP address', () => {
      assert.strictEqual(validateIP(''), false);
      assert.strictEqual(validateIP(null), false);
      assert.strictEqual(validateIP('256.1.1.1'), false);
      assert.strictEqual(validateIP('192.168.1'), false);
      assert.strictEqual(validateIP('abc.def.ghi.jkl'), false);
    });
  });
});

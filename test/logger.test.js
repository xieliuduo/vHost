/**
 * Tests for logger utility
 */

import { describe, it } from 'node:test';
import assert from 'node:assert';
import { logger } from '../src/utils/logger.js';

describe('Logger', () => {
  describe('setLevel()', () => {
    it('should set log level', () => {
      logger.setLevel('ERROR');
      assert.ok(logger.level !== undefined);
      
      logger.setLevel('DEBUG');
      assert.ok(logger.level !== undefined);
    });
  });

  describe('logging methods', () => {
    it('should have error method', () => {
      assert.strictEqual(typeof logger.error, 'function');
    });

    it('should have warn method', () => {
      assert.strictEqual(typeof logger.warn, 'function');
    });

    it('should have info method', () => {
      assert.strictEqual(typeof logger.info, 'function');
    });

    it('should have debug method', () => {
      assert.strictEqual(typeof logger.debug, 'function');
    });
  });
});

/**
 * Tests for VHost class
 */

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert';
import { VHost } from '../src/vhost.js';

describe('VHost', () => {
  let vhost;

  before(() => {
    vhost = new VHost({ name: 'test-host', port: 8080 });
  });

  after(async () => {
    if (vhost) {
      await vhost.destroy();
    }
  });

  describe('constructor', () => {
    it('should create a VHost instance with default config', () => {
      const instance = new VHost();
      assert.strictEqual(instance.config.name, 'default');
      assert.strictEqual(instance.config.port, 3000);
      assert.strictEqual(instance.initialized, false);
    });

    it('should create a VHost instance with custom config', () => {
      assert.strictEqual(vhost.config.name, 'test-host');
      assert.strictEqual(vhost.config.port, 8080);
    });
  });

  describe('init()', () => {
    it('should initialize the VHost', async () => {
      await vhost.init();
      assert.strictEqual(vhost.initialized, true);
    });

    it('should not re-initialize if already initialized', async () => {
      const firstInit = await vhost.init();
      const secondInit = await vhost.init();
      assert.strictEqual(vhost.initialized, true);
    });
  });

  describe('addHost()', () => {
    it('should add a new host', () => {
      const result = vhost.addHost('example.com', { port: 3000 });
      assert.strictEqual(result, true);
      assert.strictEqual(vhost.hosts.size, 1);
    });

    it('should throw error when hostname is missing', () => {
      assert.throws(() => {
        vhost.addHost('', { port: 3000 });
      }, /Hostname is required/);
    });

    it('should return false when host already exists', () => {
      vhost.addHost('test.com', { port: 3000 });
      const result = vhost.addHost('test.com', { port: 4000 });
      assert.strictEqual(result, false);
    });
  });

  describe('getHost()', () => {
    it('should get an existing host', () => {
      vhost.addHost('get-test.com', { port: 5000 });
      const config = vhost.getHost('get-test.com');
      assert.deepStrictEqual(config, { port: 5000 });
    });

    it('should return null for non-existent host', () => {
      const config = vhost.getHost('nonexistent.com');
      assert.strictEqual(config, null);
    });
  });

  describe('removeHost()', () => {
    it('should remove an existing host', () => {
      vhost.addHost('remove-test.com', { port: 6000 });
      const result = vhost.removeHost('remove-test.com');
      assert.strictEqual(result, true);
      assert.strictEqual(vhost.getHost('remove-test.com'), null);
    });

    it('should return false when removing non-existent host', () => {
      const result = vhost.removeHost('nonexistent.com');
      assert.strictEqual(result, false);
    });
  });

  describe('getAllHosts()', () => {
    it('should return all hosts', () => {
      vhost.clear();
      vhost.addHost('host1.com', { port: 3001 });
      vhost.addHost('host2.com', { port: 3002 });
      const hosts = vhost.getAllHosts();
      assert.strictEqual(hosts.size, 2);
      assert.ok(hosts.has('host1.com'));
      assert.ok(hosts.has('host2.com'));
    });
  });

  describe('clear()', () => {
    it('should clear all hosts', () => {
      vhost.addHost('clear-test.com', { port: 7000 });
      vhost.clear();
      assert.strictEqual(vhost.hosts.size, 0);
    });
  });
});

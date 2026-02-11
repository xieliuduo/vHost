/**
 * Basic usage example for vHost
 */

import { createVHost, VHost } from '../src/index.js';

// Example 1: Using factory function
console.log('=== Example 1: Using factory function ===');
const vhost1 = createVHost({
  name: 'my-vhost',
  port: 8080,
});

await vhost1.init();

// Add some virtual hosts
vhost1.addHost('example.com', { 
  root: '/var/www/example',
  port: 3000,
});

vhost1.addHost('api.example.com', { 
  root: '/var/www/api',
  port: 3001,
});

console.log('All hosts:', Array.from(vhost1.getAllHosts().keys()));

// Get specific host
const host = vhost1.getHost('example.com');
console.log('example.com config:', host);

// Clean up
await vhost1.destroy();

// Example 2: Using VHost class directly
console.log('\n=== Example 2: Using VHost class directly ===');
const vhost2 = new VHost({
  name: 'direct-vhost',
  port: 9000,
});

await vhost2.init();

vhost2.addHost('test.local', { 
  root: '/var/www/test',
  ssl: true,
});

console.log('Host added:', vhost2.getHost('test.local'));

// Remove host
vhost2.removeHost('test.local');
console.log('Host after removal:', vhost2.getHost('test.local'));

// Clean up
await vhost2.destroy();

console.log('\n✅ Examples completed successfully!');

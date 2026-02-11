/**
 * Advanced usage example for vHost
 */

import { VHost, logger } from '../src/index.js';

// Enable debug logging
logger.setLevel('DEBUG');

console.log('=== Advanced Usage Example ===\n');

// Create VHost instance with custom options
const vhost = new VHost({
  name: 'advanced-vhost',
  port: 8443,
  options: {
    ssl: true,
    autoStart: false,
  },
});


await vhost.init();

// Add multiple hosts
const hosts = [
  { name: 'app.example.com', config: { root: '/var/www/app', port: 3000 } },
  { name: 'admin.example.com', config: { root: '/var/www/admin', port: 3001 } },
  { name: 'api.example.com', config: { root: '/var/www/api', port: 3002 } },
  { name: 'static.example.com', config: { root: '/var/www/static', port: 3003 } },
];

console.log('Adding hosts...');
hosts.forEach(({ name, config }) => {
  vhost.addHost(name, config);
});

// List all hosts
console.log('\nAll virtual hosts:');
const allHosts = vhost.getAllHosts();
allHosts.forEach((config, hostname) => {
  console.log(`  - ${hostname}:`, config);
});

// Update a host (remove and re-add)
console.log('\nUpdating api.example.com...');
vhost.removeHost('api.example.com');
vhost.addHost('api.example.com', { 
  root: '/var/www/api-v2', 
  port: 4000,
  version: 'v2',
});

// Get updated host
console.log('Updated config:', vhost.getHost('api.example.com'));

// Clear all hosts
console.log('\nClearing all hosts...');
vhost.clear();
console.log('Remaining hosts:', vhost.getAllHosts().size);

// Clean up
await vhost.destroy();

console.log('\n✅ Advanced example completed!');

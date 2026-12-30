import assert from 'node:assert/strict';
import test from 'node:test';
import { routeRules } from '../lib/constants/kuro.js';
import router from '../lib/response/router.js';

test('all active commands load their final handlers without a processing notice wrapper', async () => {
  const routes = router.current[0].children;
  assert.ok(routes.length);
  for (const route of routes) {
    const name = Object.keys(routeRules).find(key => routeRules[key] === route.regular);
    const moduleName = name === 'bind' ? 'user' : name;
    const { default: handler } = await import(`../lib/response/${moduleName}.js`);
    assert.equal(await route.handler(), handler, name);
  }
});

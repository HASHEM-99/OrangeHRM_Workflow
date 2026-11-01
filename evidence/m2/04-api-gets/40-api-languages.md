# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/languages', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/languages', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/languages\",\"status\":200,\"body\":\"{\\\"data\\\":[{\\\"id\\\":1,\\\"name\\\":\\\"Arabic\\\"},{\\\"id\\\":2,\\\"name\\\":\\\"Chinese\\\"},{\\\"id\\\":3,\\\"name\\\":\\\"English\\\"},{\\\"id\\\":4,\\\"name\\\":\\\"French\\\"},{\\\"id\\\":5,\\\"name\\\":\\\"Russian\\\"},{\\\"id\\\":6,\\\"name\\\":\\\"Spanish\\\"}],\\\"meta\\\":{\\\"total\\\":6},\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/languages\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/languages\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

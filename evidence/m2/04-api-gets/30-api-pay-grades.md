# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/pay-grades', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/pay-grades', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/pay-grades\",\"status\":200,\"body\":\"{\\\"data\\\":[{\\\"id\\\":1,\\\"name\\\":\\\"Grade 1\\\",\\\"currencies\\\":[{\\\"name\\\":\\\"United States Dollar\\\",\\\"id\\\":\\\"USD\\\"}]},{\\\"id\\\":2,\\\"name\\\":\\\"Grade 2\\\",\\\"currencies\\\":[{\\\"name\\\":\\\"United States Dollar\\\",\\\"id\\\":\\\"USD\\\"}]},{\\\"id\\\":3,\\\"name\\\":\\\"Grade 3\\\",\\\"currencies\\\":[{\\\"name\\\":\\\"United States Dollar\\\",\\\"id\\\":\\\"USD\\\"}]},{\\\"id\\\":4,\\\"name\\\":\\\"Grade 4\\\",\\\"currencies\\\":[{\\\"name\\\":\\\"United States Dollar\\\",\\\"id\\\":\\\"USD\\\"}]},{\\\"id\\\":5,\\\"name\\\":\\\"Grade 5\\\",\\\"currencies\\\":[{\\\"name\\\":\\\"United States Dollar\\\",\\\"id\\\":\\\"USD\\\"}]},{\\\"id\\\":6,\\\"name\\\":\\\"QA swarmm4 grade\\\",\\\"currencies\\\":[]}],\\\"meta\\\":{\\\"total\\\":6},\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/pay-grades\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/pay-grades\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

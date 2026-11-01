# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/subunits/1', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/subunits/1', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/subunits/1\",\"status\":200,\"body\":\"{\\\"data\\\":{\\\"id\\\":1,\\\"name\\\":\\\"OrangeHRM\\\",\\\"unitId\\\":\\\"\\\",\\\"description\\\":\\\"\\\",\\\"level\\\":0,\\\"left\\\":1,\\\"right\\\":32},\\\"meta\\\":[],\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/subunits/1\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/subunits/1\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

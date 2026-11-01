# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/modules', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/modules', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/modules\",\"status\":200,\"body\":\"{\\\"data\\\":{\\\"admin\\\":true,\\\"pim\\\":true,\\\"leave\\\":true,\\\"time\\\":true,\\\"recruitment\\\":true,\\\"performance\\\":true,\\\"maintenance\\\":true,\\\"mobile\\\":true,\\\"directory\\\":true,\\\"claim\\\":true,\\\"buzz\\\":true},\\\"meta\\\":[],\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/modules\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/modules\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

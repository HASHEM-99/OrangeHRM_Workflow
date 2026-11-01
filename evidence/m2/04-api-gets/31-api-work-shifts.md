# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/work-shifts', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/work-shifts', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/work-shifts\",\"status\":200,\"body\":\"{\\\"data\\\":[{\\\"id\\\":1,\\\"name\\\":\\\"General\\\",\\\"hoursPerDay\\\":9,\\\"startTime\\\":\\\"08:00\\\",\\\"endTime\\\":\\\"17:00\\\"},{\\\"id\\\":2,\\\"name\\\":\\\"Twilight\\\",\\\"hoursPerDay\\\":9,\\\"startTime\\\":\\\"14:00\\\",\\\"endTime\\\":\\\"23:00\\\"}],\\\"meta\\\":{\\\"total\\\":2},\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/work-shifts\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/work-shifts\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

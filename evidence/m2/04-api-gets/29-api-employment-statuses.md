# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/employment-statuses', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/employment-statuses', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/employment-statuses\",\"status\":200,\"body\":\"{\\\"data\\\":[{\\\"id\\\":1,\\\"name\\\":\\\"Freelance\\\"},{\\\"id\\\":2,\\\"name\\\":\\\"Full-Time Contract\\\"},{\\\"id\\\":3,\\\"name\\\":\\\"Full-Time Permanent\\\"},{\\\"id\\\":4,\\\"name\\\":\\\"Full-Time Probation\\\"},{\\\"id\\\":5,\\\"name\\\":\\\"Part-Time Contract\\\"},{\\\"id\\\":6,\\\"name\\\":\\\"Part-Time Internship\\\"}],\\\"meta\\\":{\\\"total\\\":6},\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/employment-statuses\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/employment-statuses\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/educations', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/educations', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/educations\",\"status\":200,\"body\":\"{\\\"data\\\":[{\\\"id\\\":2,\\\"name\\\":\\\"Bachelor's Degree\\\"},{\\\"id\\\":4,\\\"name\\\":\\\"College Undergraduate\\\"},{\\\"id\\\":6,\\\"name\\\":\\\"Education swarmm4\\\"},{\\\"id\\\":1,\\\"name\\\":\\\"High School Diploma\\\"},{\\\"id\\\":3,\\\"name\\\":\\\"Master's Degree\\\"}],\\\"meta\\\":{\\\"total\\\":5},\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/educations\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/educations\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

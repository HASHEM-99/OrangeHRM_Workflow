# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/memberships', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/memberships', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/memberships\",\"status\":200,\"body\":\"{\\\"data\\\":[{\\\"id\\\":6,\\\"name\\\":\\\"\\\\u003Cb\\\\u003Ex\\\\u003C\\\\/b\\\\u003E Membership swarmm4\\\"},{\\\"id\\\":4,\\\"name\\\":\\\"ACCA\\\"},{\\\"id\\\":1,\\\"name\\\":\\\"British Computer Society (BCS)\\\"},{\\\"id\\\":2,\\\"name\\\":\\\"Chartered Institute of Marketing (CIM)\\\"},{\\\"id\\\":3,\\\"name\\\":\\\"CIMA\\\"},{\\\"id\\\":7,\\\"name\\\":\\\"Membership swarmm4 edited\\\"}],\\\"meta\\\":{\\\"total\\\":6},\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/memberships\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/memberships\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/licenses', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/licenses', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/licenses\",\"status\":200,\"body\":\"{\\\"data\\\":[{\\\"id\\\":1,\\\"name\\\":\\\"Certified Digital Marketing Professional (CDMP)\\\"},{\\\"id\\\":2,\\\"name\\\":\\\"Certified Information Security Manager (CISM)\\\"},{\\\"id\\\":3,\\\"name\\\":\\\"Cisco Certified Network Associate (CCNA)\\\"},{\\\"id\\\":4,\\\"name\\\":\\\"Cisco Certified Network Professional (CCNP)\\\"},{\\\"id\\\":5,\\\"name\\\":\\\"Microsoft Certified Systems Engineer (MCSE)\\\"},{\\\"id\\\":6,\\\"name\\\":\\\"PMI Agile Certified Practitioner (PMI-ACP)\\\"}],\\\"meta\\\":{\\\"total\\\":6},\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/licenses\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/licenses\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

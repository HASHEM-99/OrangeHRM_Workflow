# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/users?status=false', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/users?status=false', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/users?status=false\",\"status\":200,\"body\":\"{\\\"data\\\":[{\\\"id\\\":72,\\\"userName\\\":\\\"qa.swarmm1\\\",\\\"deleted\\\":false,\\\"status\\\":false,\\\"employee\\\":{\\\"empNumber\\\":239,\\\"employeeId\\\":\\\"7731\\\",\\\"firstName\\\":\\\"Zo\\\\u00eb \\\\u0141ukasz\\\",\\\"middleName\\\":\\\"\\\",\\\"lastName\\\":\\\"\\\\u00d1and\\\\u00fa swarmm1\\\",\\\"terminationId\\\":null},\\\"userRole\\\":{\\\"id\\\":1,\\\"name\\\":\\\"Admin\\\",\\\"displayName\\\":\\\"Admin\\\"}},{\\\"id\\\":67,\\\"userName\\\":\\\"qa.swarmm2\\\",\\\"deleted\\\":false,\\\"status\\\":false,\\\"employee\\\":{\\\"empNumber\\\":69,\\\"employeeId\\\":\\\"0277\\\",\\\"firstName\\\":\\\"Ranga\\\",\\\"middleName\\\":\\\"\\\",\\\"lastName\\\":\\\"Akunuri\\\",\\\"terminationId\\\":null},\\\"userRole\\\":{\\\"id\\\":1,\\\"name\\\":\\\"Admin\\\",\\\"displayName\\\":\\\"Admin\\\"}}],\\\"meta\\\":{\\\"total\\\":2},\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/users?status=false\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/users?status=false\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

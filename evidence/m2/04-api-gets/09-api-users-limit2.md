# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/users?limit=2&offset=0', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/users?limit=2&offset=0', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/users?limit=2&offset=0\",\"status\":200,\"body\":\"{\\\"data\\\":[{\\\"id\\\":75,\\\"userName\\\":\\\"aagj aasasdw\\\",\\\"deleted\\\":false,\\\"status\\\":true,\\\"employee\\\":{\\\"empNumber\\\":7,\\\"employeeId\\\":\\\"55555\\\",\\\"firstName\\\":\\\"John\\\",\\\"middleName\\\":\\\"Mike\\\",\\\"lastName\\\":\\\"Doe\\\",\\\"terminationId\\\":null},\\\"userRole\\\":{\\\"id\\\":1,\\\"name\\\":\\\"Admin\\\",\\\"displayName\\\":\\\"Admin\\\"}},{\\\"id\\\":1,\\\"userName\\\":\\\"Admin\\\",\\\"deleted\\\":false,\\\"status\\\":true,\\\"employee\\\":{\\\"empNumber\\\":7,\\\"employeeId\\\":\\\"55555\\\",\\\"firstName\\\":\\\"John\\\",\\\"middleName\\\":\\\"Mike\\\",\\\"lastName\\\":\\\"Doe\\\",\\\"terminationId\\\":null},\\\"userRole\\\":{\\\"id\\\":1,\\\"name\\\":\\\"Admin\\\",\\\"displayName\\\":\\\"Admin\\\"}}],\\\"meta\\\":{\\\"total\\\":20},\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/users?limit=2&offset=0\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/users?limit=2&offset=0\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

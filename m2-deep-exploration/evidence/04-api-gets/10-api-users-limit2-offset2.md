# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/users?limit=2&offset=2', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/users?limit=2&offset=2', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/users?limit=2&offset=2\",\"status\":200,\"body\":\"{\\\"data\\\":[{\\\"id\\\":59,\\\"userName\\\":\\\"asdasd\\\",\\\"deleted\\\":false,\\\"status\\\":true,\\\"employee\\\":{\\\"empNumber\\\":170,\\\"employeeId\\\":\\\"0373\\\",\\\"firstName\\\":\\\"asd\\\",\\\"middleName\\\":\\\"asd\\\",\\\"lastName\\\":\\\"asd\\\",\\\"terminationId\\\":null},\\\"userRole\\\":{\\\"id\\\":2,\\\"name\\\":\\\"ESS\\\",\\\"displayName\\\":\\\"ESS\\\"}},{\\\"id\\\":54,\\\"userName\\\":\\\"FMLName\\\",\\\"deleted\\\":false,\\\"status\\\":true,\\\"employee\\\":{\\\"empNumber\\\":137,\\\"employeeId\\\":\\\"1234\\\",\\\"firstName\\\":\\\"Qwerty\\\",\\\"middleName\\\":\\\"Qwerty\\\",\\\"lastName\\\":\\\"LName\\\",\\\"terminationId\\\":null},\\\"userRole\\\":{\\\"id\\\":2,\\\"name\\\":\\\"ESS\\\",\\\"displayName\\\":\\\"ESS\\\"}}],\\\"meta\\\":{\\\"total\\\":20},\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/users?limit=2&offset=2\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/users?limit=2&offset=2\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

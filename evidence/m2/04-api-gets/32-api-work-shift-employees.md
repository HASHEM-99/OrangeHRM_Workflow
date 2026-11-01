# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/work-shifts/employees?limit=5', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/work-shifts/employees?limit=5', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/work-shifts/employees?limit=5\",\"status\":200,\"body\":\"{\\\"data\\\":[{\\\"empNumber\\\":298,\\\"lastName\\\":\\\"005\\\",\\\"firstName\\\":\\\"PT_User\\\",\\\"middleName\\\":\\\"\\\",\\\"employeeId\\\":\\\"9917\\\",\\\"terminationId\\\":null},{\\\"empNumber\\\":104,\\\"lastName\\\":\\\"010Z\\\",\\\"firstName\\\":\\\"A8DCo\\\",\\\"middleName\\\":\\\"4Ys\\\",\\\"employeeId\\\":\\\"0312\\\",\\\"terminationId\\\":null},{\\\"empNumber\\\":279,\\\"lastName\\\":\\\"2\\\",\\\"firstName\\\":\\\"James\\\",\\\"middleName\\\":\\\"\\\",\\\"employeeId\\\":\\\"0778\\\",\\\"terminationId\\\":null},{\\\"empNumber\\\":128,\\\"lastName\\\":\\\"444444\\\",\\\"firstName\\\":\\\"123445\\\",\\\"middleName\\\":\\\"34\\\",\\\"employeeId\\\":\\\"dfgsjsjdh\\\",\\\"terminationId\\\":null},{\\\"empNumber\\\":86,\\\"lastName\\\":\\\"5TlV\\\",\\\"firstName\\\":\\\"99N75\\\",\\\"middleName\\\":\\\"425\\\",\\\"employeeId\\\":\\\"0295\\\",\\\"terminationId\\\":null}],\\\"meta\\\":{\\\"total\\\":166},\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/work-shifts/employees?limit=5\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/work-shifts/employees?limit=5\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

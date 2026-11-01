# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/job-categories?sortField=x.name', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/job-categories?sortField=x.name', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/job-categories?sortField=x.name\",\"status\":422,\"body\":\"{\\\"error\\\":{\\\"status\\\":\\\"422\\\",\\\"message\\\":\\\"Invalid Parameter\\\",\\\"data\\\":{\\\"invalidParamKeys\\\":[\\\"sortField\\\"]}}}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/job-categories?sortField=x.name\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/job-categories?sortField=x.name\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index
- Page Title: OrangeHRM
- Console: 8 errors, 0 warnings
### Events
- New console entries: evidence\playwright-mcp\console-2026-10-29T13-01-31-737Z.log#L9

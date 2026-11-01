# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/validation/user-name?userName=qa_ai_m2_probe_1029', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/validation/user-name?userName=qa_ai_m2_probe_1029', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/validation/user-name?userName=qa_ai_m2_probe_1029\",\"status\":200,\"body\":\"{\\\"data\\\":{\\\"valid\\\":true},\\\"meta\\\":[],\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/validation/user-name?userName=qa_ai_m2_probe_1029\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/validation/user-name?userName=qa_ai_m2_probe_1029\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

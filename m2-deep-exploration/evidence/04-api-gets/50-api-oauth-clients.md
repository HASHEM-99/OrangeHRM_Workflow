# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/oauth-clients', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/oauth-clients', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/oauth-clients\",\"status\":200,\"body\":\"{\\\"data\\\":[{\\\"id\\\":1,\\\"name\\\":\\\"OrangeHRM Mobile App\\\",\\\"clientId\\\":\\\"orangehrm_mobile_app\\\",\\\"redirectUri\\\":\\\"com.orangehrm.opensource:\\\\/\\\\/oauthredirect\\\",\\\"enabled\\\":true,\\\"confidential\\\":false}],\\\"meta\\\":{\\\"total\\\":1},\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/oauth-clients\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/oauth-clients\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

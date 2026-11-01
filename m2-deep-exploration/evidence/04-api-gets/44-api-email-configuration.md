# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/email-configuration', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/email-configuration', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/email-configuration\",\"status\":200,\"body\":\"{\\\"data\\\":{\\\"mailType\\\":\\\"sendmail\\\",\\\"sentAs\\\":\\\"admin@mail.com\\\",\\\"smtpHost\\\":null,\\\"smtpPort\\\":null,\\\"smtpUsername\\\":null,\\\"smtpAuthType\\\":null,\\\"smtpSecurityType\\\":\\\"none\\\"},\\\"meta\\\":[],\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/email-configuration\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/email-configuration\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

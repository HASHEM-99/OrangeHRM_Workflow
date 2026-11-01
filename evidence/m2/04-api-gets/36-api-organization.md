# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/organization', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/organization', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/organization\",\"status\":200,\"body\":\"{\\\"data\\\":{\\\"name\\\":\\\"OrangeHRM\\\",\\\"taxId\\\":\\\"IT968638\\\",\\\"registrationNumber\\\":\\\"9932770713710\\\",\\\"phone\\\":\\\"7968963668\\\",\\\"fax\\\":\\\"8762692\\\",\\\"email\\\":\\\"info@orangehrm.com\\\",\\\"country\\\":\\\"IN\\\",\\\"province\\\":\\\"NJ\\\",\\\"city\\\":\\\"Secaucus\\\",\\\"zipCode\\\":\\\"6290001\\\",\\\"street1\\\":\\\"538 Teal Plaza\\\",\\\"street2\\\":\\\"Mysore\\\",\\\"note\\\":\\\"Sample Notes\\\"},\\\"meta\\\":[],\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/organization\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/organization\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

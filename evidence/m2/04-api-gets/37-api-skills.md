# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/skills?limit=3', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/skills?limit=3', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/skills?limit=3\",\"status\":200,\"body\":\"{\\\"data\\\":[{\\\"id\\\":27,\\\"name\\\":\\\"\\\\u003Cb\\\\u003Ex\\\\u003C\\\\/b\\\\u003Eaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\\\",\\\"description\\\":null},{\\\"id\\\":28,\\\"name\\\":\\\"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\\\",\\\"description\\\":null},{\\\"id\\\":3,\\\"name\\\":\\\"Content Creation\\\",\\\"description\\\":\\\"Marketing Skill\\\"}],\\\"meta\\\":{\\\"total\\\":24},\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/skills?limit=3\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/skills?limit=3\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/theme', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/theme', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/theme\",\"status\":200,\"body\":\"{\\\"data\\\":{\\\"name\\\":\\\"custom\\\",\\\"variables\\\":{\\\"primaryColor\\\":\\\"#15f4e9\\\",\\\"primaryFontColor\\\":\\\"#060000\\\",\\\"secondaryColor\\\":\\\"#d91442\\\",\\\"secondaryFontColor\\\":\\\"#e2c90e\\\",\\\"primaryGradientStartColor\\\":\\\"#60ff0b\\\",\\\"primaryGradientEndColor\\\":\\\"#2d17f3\\\"},\\\"showSocialMediaImages\\\":true,\\\"clientLogo\\\":null,\\\"clientBanner\\\":null,\\\"loginBanner\\\":null},\\\"meta\\\":[],\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/theme\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/theme\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/core/about', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/core/about', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/core/about\",\"status\":200,\"body\":\"{\\\"data\\\":{\\\"companyName\\\":\\\"OrangeHRM\\\",\\\"productName\\\":\\\"OrangeHRM OS\\\",\\\"version\\\":\\\"5.9\\\",\\\"numberOfActiveEmployee\\\":166,\\\"numberOfPastEmployee\\\":0},\\\"meta\\\":[],\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/core/about\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/core/about\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

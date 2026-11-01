# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/job-titles?limit=3&sortField=jt.jobTitleName&sortOrder=DESC', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/job-titles?limit=3&sortField=jt.jobTitleName&sortOrder=DESC', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/job-titles?limit=3&sortField=jt.jobTitleName&sortOrder=DESC\",\"status\":200,\"body\":\"{\\\"data\\\":[{\\\"id\\\":4,\\\"title\\\":\\\"VP - Sales & Marketing\\\",\\\"description\\\":\\\"\\\",\\\"note\\\":\\\"\\\",\\\"jobSpecification\\\":{\\\"id\\\":null,\\\"filename\\\":null,\\\"fileType\\\":null,\\\"fileSize\\\":null}},{\\\"id\\\":5,\\\"title\\\":\\\"VP - Client Services\\\",\\\"description\\\":\\\"\\\",\\\"note\\\":\\\"\\\",\\\"jobSpecification\\\":{\\\"id\\\":null,\\\"filename\\\":null,\\\"fileType\\\":null,\\\"fileSize\\\":null}},{\\\"id\\\":19,\\\"title\\\":\\\"Support Specialist\\\",\\\"description\\\":\\\"\\\",\\\"note\\\":\\\"\\\",\\\"jobSpecification\\\":{\\\"id\\\":null,\\\"filename\\\":null,\\\"fileType\\\":null,\\\"fileSize\\\":null}}],\\\"meta\\\":{\\\"total\\\":35},\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/job-titles?limit=3&sortField=jt.jobTitleName&sortOrder=DESC\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/job-titles?limit=3&sortField=jt.jobTitleName&sortOrder=DESC\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

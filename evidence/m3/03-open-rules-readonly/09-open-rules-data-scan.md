# browser_evaluate

args: {"function":"async () => { const g = async (u) => { const r = await fetch('/web/index.php/api/v2' + u, { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { u, status: r.status, b }; }; const pg = (await g('/admin/pay-grades?limit=200')).b; const mem = (await g('/admin/memberships?limit=200')).b; const loc = (await g('/admin/locations?limit=200')).b; const len = (arr) => arr.map(x => ({ id: x.id, len: x.name.length })).filter(x => x.len > 50); const dup = (arr) => { const m = {}; arr.forEach(x => { const k = x.name.trim().toLowerCase(); (m[k] = m[k] || []).push(x.id); }); return Object.entries(m).filter(([, ids]) => ids.length > 1).map(([name, ids]) => ({ name, ids })); }; const errs = []; for (const u of ['/admin/users/999999999', '/admin/does-not-exist', '/admin/pay-grades?limit=abc', '/admin/users?foo=bar']) { const r = await g(u); errs.push({ u, http: r.status, statusField: r.b && r.b.error ? r.b.error.status : null, statusType: r.b && r.b.error ? typeof r.b.error.status : null, message: r.b && r.b.error ? r.b.error.message : (r.b ? 'non-error body' : 'no JSON') }); } return { payGrades: { total: pg.meta.total, longestName: Math.max(...pg.data.map(x => x.name.length)), over50: len(pg.data), duplicates: dup(pg.data) }, memberships: { total: mem.meta.total, longestName: Math.max(...mem.data.map(x => x.name.length)), over50: len(mem.data), duplicates: dup(mem.data) }, locations: { total: loc.meta.total, duplicates: dup(loc.data) }, errorShapes: errs }; }"}

### Result
{
  "payGrades": {
    "total": 6,
    "longestName": 7,
    "over50": [],
    "duplicates": []
  },
  "memberships": {
    "total": 4,
    "longestName": 38,
    "over50": [],
    "duplicates": []
  },
  "locations": {
    "total": 4,
    "duplicates": []
  },
  "errorShapes": [
    {
      "u": "/admin/users/999999999",
      "http": 404,
      "statusField": "404",
      "statusType": "string",
      "message": "Record Not Found"
    },
    {
      "u": "/admin/does-not-exist",
      "http": 404,
      "statusField": null,
      "statusType": null,
      "message": "no JSON"
    },
    {
      "u": "/admin/pay-grades?limit=abc",
      "http": 422,
      "statusField": "422",
      "statusType": "string",
      "message": "Invalid Parameter"
    },
    {
      "u": "/admin/users?foo=bar",
      "http": 422,
      "statusField": "422",
      "statusType": "string",
      "message": "Invalid Parameter"
    }
  ]
}
### Ran Playwright code
```js
await page.evaluate('async () => { const g = async (u) => { const r = await fetch(\'/web/index.php/api/v2\' + u, { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { u, status: r.status, b }; }; const pg = (await g(\'/admin/pay-grades?limit=200\')).b; const mem = (await g(\'/admin/memberships?limit=200\')).b; const loc = (await g(\'/admin/locations?limit=200\')).b; const len = (arr) => arr.map(x => ({ id: x.id, len: x.name.length })).filter(x => x.len > 50); const dup = (arr) => { const m = {}; arr.forEach(x => { const k = x.name.trim().toLowerCase(); (m[k] = m[k] || []).push(x.id); }); return Object.entries(m).filter(([, ids]) => ids.length > 1).map(([name, ids]) => ({ name, ids })); }; const errs = []; for (const u of [\'/admin/users/999999999\', \'/admin/does-not-exist\', \'/admin/pay-grades?limit=abc\', \'/admin/users?foo=bar\']) { const r = await g(u); errs.push({ u, http: r.status, statusField: r.b && r.b.error ? r.b.error.status : null, statusType: r.b && r.b.error ? typeof r.b.error.status : null, message: r.b && r.b.error ? r.b.error.message : (r.b ? \'non-error body\' : \'no JSON\') }); } return { payGrades: { total: pg.meta.total, longestName: Math.max(...pg.data.map(x => x.name.length)), over50: len(pg.data), duplicates: dup(pg.data) }, memberships: { total: mem.meta.total, longestName: Math.max(...mem.data.map(x => x.name.length)), over50: len(mem.data), duplicates: dup(mem.data) }, locations: { total: loc.meta.total, duplicates: dup(loc.data) }, errorShapes: errs }; }');
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index
- Page Title: OrangeHRM
- Console: 4 errors, 0 warnings
### Events
- New console entries: evidence\playwright-mcp\console-2026-10-29T21-35-29-201Z.log#L2-L5

# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/educations?limit=50', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": [
      {
        "id": 2,
        "name": "Bachelor's Degree"
      },
      {
        "id": 4,
        "name": "College Undergraduate"
      },
      {
        "id": 1,
        "name": "High School Diploma"
      },
      {
        "id": 3,
        "name": "Master's Degree"
      }
    ],
    "meta": {
      "total": 4
    },
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/educations?limit=50\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

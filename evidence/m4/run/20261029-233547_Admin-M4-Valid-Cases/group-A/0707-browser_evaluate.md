# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/employment-statuses?limit=200', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": [
      {
        "id": 1,
        "name": "Freelance"
      },
      {
        "id": 7,
        "name": "Full-time"
      },
      {
        "id": 2,
        "name": "Full-Time Contract"
      },
      {
        "id": 3,
        "name": "Full-Time Permanent"
      },
      {
        "id": 4,
        "name": "Full-Time Probation"
      },
      {
        "id": 5,
        "name": "Part-Time Contract"
      },
      {
        "id": 6,
        "name": "Part-Time Internship"
      }
    ],
    "meta": {
      "total": 7
    },
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/employment-statuses?limit=200\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

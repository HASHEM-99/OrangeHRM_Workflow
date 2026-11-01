# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/job-categories?limit=500', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": [
      {
        "id": 7,
        "name": "Craft Workers"
      },
      {
        "id": 9,
        "name": "Laborers and Helpers"
      },
      {
        "id": 6,
        "name": "Office and Clerical Workers"
      },
      {
        "id": 1,
        "name": "Officials and Managers"
      },
      {
        "id": 5,
        "name": "Operatives"
      },
      {
        "id": 2,
        "name": "Professionals"
      },
      {
        "id": 12,
        "name": "QA_AI_1030a_JobCat_Ed"
      },
      {
        "id": 4,
        "name": "Sales Workers"
      },
      {
        "id": 8,
        "name": "Service Workers"
      },
      {
        "id": 3,
        "name": "Technicians"
      }
    ],
    "meta": {
      "total": 10
    },
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/job-categories?limit=500\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

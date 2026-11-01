# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/pay-grades?limit=500', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": [
      {
        "id": 1,
        "name": "Grade 1",
        "currencies": [
          {
            "name": "United States Dollar",
            "id": "USD"
          }
        ]
      },
      {
        "id": 2,
        "name": "Grade 2",
        "currencies": [
          {
            "name": "United States Dollar",
            "id": "USD"
          }
        ]
      },
      {
        "id": 3,
        "name": "Grade 3",
        "currencies": [
          {
            "name": "United States Dollar",
            "id": "USD"
          }
        ]
      },
      {
        "id": 4,
        "name": "Grade 4",
        "currencies": [
          {
            "name": "United States Dollar",
            "id": "USD"
          }
        ]
      },
      {
        "id": 5,
        "name": "Grade 5",
        "currencies": [
          {
            "name": "United States Dollar",
            "id": "USD"
          }
        ]
      },
      {
        "id": 11,
        "name": "QA_AI_1030a_PayGrade_Ed",
        "currencies": [
          {
            "name": "Euro",
            "id": "EUR"
          }
        ]
      }
    ],
    "meta": {
      "total": 6
    },
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/pay-grades?limit=500\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

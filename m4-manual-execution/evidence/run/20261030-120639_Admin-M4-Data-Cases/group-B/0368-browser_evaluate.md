# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/work-shifts?limit=500', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": [
      {
        "id": 1,
        "name": "General",
        "hoursPerDay": 9,
        "startTime": "08:00",
        "endTime": "17:00"
      },
      {
        "id": 3,
        "name": "QA_AI_1030a_Shift_Ed",
        "hoursPerDay": 8,
        "startTime": "09:00",
        "endTime": "17:00"
      },
      {
        "id": 2,
        "name": "Twilight",
        "hoursPerDay": 9,
        "startTime": "14:00",
        "endTime": "23:00"
      }
    ],
    "meta": {
      "total": 3
    },
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/work-shifts?limit=500\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

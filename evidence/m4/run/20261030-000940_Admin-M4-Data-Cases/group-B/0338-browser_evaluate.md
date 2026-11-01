# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/work-shifts/3', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": {
      "id": 3,
      "name": "QA_AI_1030a_Shift",
      "hoursPerDay": 8,
      "startTime": "09:00",
      "endTime": "17:00",
      "employees": []
    },
    "meta": [],
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/work-shifts/3\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

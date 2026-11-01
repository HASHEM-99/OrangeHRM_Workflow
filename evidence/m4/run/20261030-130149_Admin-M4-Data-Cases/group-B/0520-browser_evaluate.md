# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/languages?limit=500', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": [
      {
        "id": 1,
        "name": "Arabic"
      },
      {
        "id": 2,
        "name": "Chinese"
      },
      {
        "id": 3,
        "name": "English"
      },
      {
        "id": 4,
        "name": "French"
      },
      {
        "id": 8,
        "name": "QA_AI_1030a_Lang_Ed"
      },
      {
        "id": 5,
        "name": "Russian"
      },
      {
        "id": 6,
        "name": "Spanish"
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
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/languages?limit=500\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

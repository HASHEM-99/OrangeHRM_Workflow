# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/memberships?limit=500', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": [
      {
        "id": 4,
        "name": "ACCA"
      },
      {
        "id": 1,
        "name": "British Computer Society (BCS)"
      },
      {
        "id": 2,
        "name": "Chartered Institute of Marketing (CIM)"
      },
      {
        "id": 3,
        "name": "CIMA"
      },
      {
        "id": 5,
        "name": "QA_AI_1030a_Member_Ed"
      }
    ],
    "meta": {
      "total": 5
    },
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/memberships?limit=500\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

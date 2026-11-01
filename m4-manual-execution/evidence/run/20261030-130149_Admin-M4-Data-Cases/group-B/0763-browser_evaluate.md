# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/pay-grades/11/currencies?limit=50', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": [],
    "meta": {
      "payGradeId": 11,
      "total": 0
    },
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/pay-grades/11/currencies?limit=50\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

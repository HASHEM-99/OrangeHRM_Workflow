# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/modules', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": {
      "admin": true,
      "pim": true,
      "leave": true,
      "time": true,
      "recruitment": true,
      "performance": true,
      "maintenance": true,
      "mobile": true,
      "directory": true,
      "claim": true,
      "buzz": true
    },
    "meta": [],
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/modules\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

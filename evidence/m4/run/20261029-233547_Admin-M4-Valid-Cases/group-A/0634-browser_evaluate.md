# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/email-subscriptions', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": [
      {
        "id": 1,
        "name": "Leave Applications",
        "subscribers": [],
        "isEnabled": false
      },
      {
        "id": 3,
        "name": "Leave Approvals",
        "subscribers": [],
        "isEnabled": false
      },
      {
        "id": 2,
        "name": "Leave Assignments",
        "subscribers": [],
        "isEnabled": false
      },
      {
        "id": 4,
        "name": "Leave Cancellations",
        "subscribers": [],
        "isEnabled": false
      },
      {
        "id": 5,
        "name": "Leave Rejections",
        "subscribers": [],
        "isEnabled": false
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
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/email-subscriptions\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

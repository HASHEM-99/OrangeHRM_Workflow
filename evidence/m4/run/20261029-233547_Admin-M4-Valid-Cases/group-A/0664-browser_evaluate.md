# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/oauth-clients?limit=50', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": [
      {
        "id": 1,
        "name": "OrangeHRM Mobile App",
        "clientId": "orangehrm_mobile_app",
        "redirectUri": "com.orangehrm.opensource://oauthredirect",
        "enabled": true,
        "confidential": false
      }
    ],
    "meta": {
      "total": 1
    },
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/oauth-clients?limit=50\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

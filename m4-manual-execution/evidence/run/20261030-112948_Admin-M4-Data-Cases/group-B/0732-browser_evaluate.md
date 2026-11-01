# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/memberships?limit=500', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 401,
  "body": {
    "error": {
      "status": 401,
      "message": "Session expired"
    }
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/memberships?limit=500\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
- Page Title: OrangeHRM
- Console: 1 errors, 0 warnings
### Events
- New console entries: evidence\playwright-mcp\console-2026-10-30T11-59-58-271Z.log#L12

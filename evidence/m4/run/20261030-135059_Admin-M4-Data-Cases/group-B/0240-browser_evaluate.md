# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/subunits', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 500,
  "body": null
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/subunits\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewCompanyStructure
- Page Title: OrangeHRM
- Console: 1 errors, 0 warnings
### Events
- New console entries: evidence\playwright-mcp\console-2026-10-30T13-59-15-880Z.log#L1

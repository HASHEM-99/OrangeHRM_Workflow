# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/job-titles?limit=500', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Error
TypeError: Failed to fetch
    at eval (eval at <anonymous> (eval at evaluate (:368:30)), <anonymous>:1:32)
    at eval (eval at evaluate (:368:30), <anonymous>:4:50)
    at UtilityScript.evaluate (<anonymous>:370:16)
    at UtilityScript.<anonymous> (<anonymous>:1:44)
### Page
- Page URL: chrome-error://chromewebdata/
- Page Title: opensource-demo.orangehrmlive.com
- HTTP status: 500
- Console: 2 errors, 0 warnings
### Events
- New console entries: evidence\playwright-mcp\console-2026-10-29T23-59-53-243Z.log#L2

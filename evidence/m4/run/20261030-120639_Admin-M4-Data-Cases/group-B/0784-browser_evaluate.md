# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/memberships?limit=500', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Error
Execution context was destroyed, most likely because of a navigation.
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/membership
- Page Title: Loading https://opensource-demo.orangehrmlive.com/web/index.php/admin/membership

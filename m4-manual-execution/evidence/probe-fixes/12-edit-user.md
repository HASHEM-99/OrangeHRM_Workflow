# browser_click

args: {"element":"edit second user (not Admin)","target":".oxd-table-card >> nth=1 >> button:has(.bi-pencil-fill)"}

### Ran Playwright code
```js
await page.locator('.oxd-table-card').nth(1).locator('button:has(.bi-pencil-fill)').click();
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser/112
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-30T13-00-44-078Z.yml)

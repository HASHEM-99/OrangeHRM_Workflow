# browser_click

args: {"element":"edit first pay grade","target":".oxd-table-card >> nth=0 >> button:has(.bi-pencil-fill)"}

### Ran Playwright code
```js
await page.locator('.oxd-table-card').first().locator('button:has(.bi-pencil-fill)').click();
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/payGrade/1
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-30T00-59-53-405Z.yml)

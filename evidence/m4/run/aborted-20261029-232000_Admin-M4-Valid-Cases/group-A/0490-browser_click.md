# browser_click

args: {"element":"expand a collapsed unit","target":".oxd-tree-node-toggle:has(.bi-chevron-down) button >> nth=0"}

### Ran Playwright code
```js
await page.locator('.oxd-tree-node-toggle:has(.bi-chevron-down) button').first().click();
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewCompanyStructure
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T23-31-42-036Z.yml)

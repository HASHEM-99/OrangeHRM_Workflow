# browser_click

args: {"element":"button:has-text(\"Add\") >> nth=0","target":"button:has-text(\"Add\") >> nth=0"}

### Ran Playwright code
```js
await page.locator('button:has-text("Add")').first().click();
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewCompanyStructure
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-30T18-22-11-779Z.yml)

# browser_wait_for

args: {"text":"Add Organization Unit","time":5}

### Result
Waited for Add Organization Unit
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 5 * 1000));
await page.getByText("Add Organization Unit").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewCompanyStructure
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T23-04-24-337Z.yml)

# browser_wait_for

args: {"text":"Add Employment Status","time":30}

### Result
Waited for Add Employment Status
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("Add Employment Status").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveEmploymentStatus
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T22-55-53-007Z.yml)

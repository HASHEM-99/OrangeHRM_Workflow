# browser_wait_for

args: {"text":"Apply Leave","time":30}

### Result
Waited for Apply Leave
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("Apply Leave").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/leave/applyLeave
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-24T16-21-29-818Z.yml)

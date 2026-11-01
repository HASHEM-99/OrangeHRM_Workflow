# browser_wait_for

args: {"text":"Job Details","time":30}

### Result
Waited for Job Details
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("Job Details").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewJobDetails/empNumber/7
- Page Title: OrangeHRM
- Console: 1 errors, 0 warnings
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T12-47-05-937Z.yml)
### Events
- New console entries: evidence\playwright-mcp\console-2026-10-29T12-46-35-231Z.log#L1

# browser_wait_for

args: {"text":"Job Details","time":5}

### Result
Waited for Job Details
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 5 * 1000));
await page.getByText("Job Details").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewJobDetails/empNumber/104
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-30T00-24-04-523Z.yml)

# browser_wait_for

args: {"text":"Performance","time":30}

### Result
Waited for Performance
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("Performance").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/performance/searchEvaluatePerformanceReview
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-24T16-07-18-681Z.yml)

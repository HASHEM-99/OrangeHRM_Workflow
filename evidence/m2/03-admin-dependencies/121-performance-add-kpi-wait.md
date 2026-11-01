# browser_wait_for

args: {"text":"Add Key Performance Indicator","time":30}

### Result
Waited for Add Key Performance Indicator
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("Add Key Performance Indicator").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/performance/saveKpi
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T12-52-18-725Z.yml)

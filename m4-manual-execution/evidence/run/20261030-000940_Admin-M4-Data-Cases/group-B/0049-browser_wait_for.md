# browser_wait_for

args: {"text":"Add Key Performance Indicator","time":5}

### Result
Waited for Add Key Performance Indicator
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 5 * 1000));
await page.getByText("Add Key Performance Indicator").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/performance/saveKpi
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-30T00-11-22-742Z.yml)

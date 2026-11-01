# browser_wait_for

args: {"text":"Dashboard","time":5}

### Result
Waited for Dashboard
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 5 * 1000));
await page.getByText("Dashboard").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T23-13-05-478Z.yml)

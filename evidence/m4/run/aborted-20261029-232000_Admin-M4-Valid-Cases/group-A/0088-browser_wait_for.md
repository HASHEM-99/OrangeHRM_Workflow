# browser_wait_for

args: {"text":"Email Configuration","time":5}

### Result
Waited for Email Configuration
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 5 * 1000));
await page.getByText("Email Configuration").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/listMailConfiguration
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T23-23-02-570Z.yml)

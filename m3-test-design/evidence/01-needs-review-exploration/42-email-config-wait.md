# browser_wait_for

args: {"text":"Email Configuration","time":30}

### Result
Waited for Email Configuration
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("Email Configuration").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/listMailConfiguration
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T21-31-58-247Z.yml)

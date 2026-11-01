# browser_wait_for

args: {"text":"OAuth Client List","time":30}

### Result
Waited for OAuth Client List
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("OAuth Client List").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/registerOAuthClient
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T22-33-00-409Z.yml)

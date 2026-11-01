# browser_wait_for

args: {"text":"OAuth Client","time":30}

### Result
Waited for OAuth Client
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("OAuth Client").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/registerOAuthClient
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T12-52-34-121Z.yml)

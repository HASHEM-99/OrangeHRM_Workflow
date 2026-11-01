# browser_wait_for

args: {"text":"Login","time":20}

### Result
Waited for Login
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 20 * 1000));
await page.getByText("Login").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T23-04-45-064Z.yml)
### Events
- New console entries: evidence\playwright-mcp\console-2026-10-29T23-03-45-263Z.log#L1

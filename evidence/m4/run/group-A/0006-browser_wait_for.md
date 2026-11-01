# browser_wait_for

args: {"text":"Login","time":30}

### Result
Waited for Login
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("Login").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T22-17-29-202Z.yml)
### Events
- New console entries: evidence\playwright-mcp\console-2026-10-29T22-16-58-774Z.log#L1

# browser_wait_for

args: {"text":"Add Language","time":5}

### Result
Waited for Add Language
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 5 * 1000));
await page.getByText("Add Language").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveLanguages
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T23-33-25-757Z.yml)

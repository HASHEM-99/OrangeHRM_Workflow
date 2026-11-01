# browser_wait_for

args: {"text":"Qualifications","time":5}

### Result
Waited for Qualifications
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 5 * 1000));
await page.getByText("Qualifications").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewQualifications/empNumber/230
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T23-55-29-377Z.yml)

# browser_take_screenshot

args: {"filename":"evidence\\m4\\shots\\TC-AUTH-001_admin-logs-in_PASS.png","fullPage":false}

### Result
- [Screenshot of viewport](evidence\m4\shots\TC-AUTH-001_admin-logs-in_PASS.png)
### Ran Playwright code
```js
// Screenshot viewport and save it as evidence\m4\shots\TC-AUTH-001_admin-logs-in_PASS.png
await page.screenshot({
  fullPage: false,
  path: 'evidence\\m4\\shots\\TC-AUTH-001_admin-logs-in_PASS.png',
  scale: 'css',
  type: 'png'
});
```

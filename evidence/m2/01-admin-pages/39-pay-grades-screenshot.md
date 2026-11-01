# browser_take_screenshot

args: {"filename":"evidence\\m2\\01-admin-pages\\pay-grades.png","fullPage":true}

### Result
- [Screenshot of full page](evidence\m2\01-admin-pages\pay-grades.png)
### Ran Playwright code
```js
// Screenshot full page and save it as evidence\m2\01-admin-pages\pay-grades.png
await page.screenshot({
  fullPage: true,
  path: 'evidence\\m2\\01-admin-pages\\pay-grades.png',
  scale: 'css',
  type: 'png'
});
```

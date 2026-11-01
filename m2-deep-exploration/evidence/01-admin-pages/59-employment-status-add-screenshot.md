# browser_take_screenshot

args: {"filename":"evidence\\m2\\01-admin-pages\\employment-status-add.png","fullPage":true}

### Result
- [Screenshot of full page](evidence\m2\01-admin-pages\employment-status-add.png)
### Ran Playwright code
```js
// Screenshot full page and save it as evidence\m2\01-admin-pages\employment-status-add.png
await page.screenshot({
  fullPage: true,
  path: 'evidence\\m2\\01-admin-pages\\employment-status-add.png',
  scale: 'css',
  type: 'png'
});
```

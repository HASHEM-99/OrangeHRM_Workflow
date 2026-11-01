# browser_take_screenshot

args: {"filename":"evidence\\m1\\01-login-dashboard\\dashboard.png","fullPage":true}

### Result
- [Screenshot of full page](evidence\m1\01-login-dashboard\dashboard.png)
### Ran Playwright code
```js
// Screenshot full page and save it as evidence\m1\01-login-dashboard\dashboard.png
await page.screenshot({
  fullPage: true,
  path: 'evidence\\m1\\01-login-dashboard\\dashboard.png',
  scale: 'css',
  type: 'png'
});
```

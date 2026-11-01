# browser_take_screenshot

args: {"filename":"evidence\\m2\\01-admin-pages\\email-config.png","fullPage":true}

### Result
- [Screenshot of full page](evidence\m2\01-admin-pages\email-config.png)
### Ran Playwright code
```js
// Screenshot full page and save it as evidence\m2\01-admin-pages\email-config.png
await page.screenshot({
  fullPage: true,
  path: 'evidence\\m2\\01-admin-pages\\email-config.png',
  scale: 'css',
  type: 'png'
});
```

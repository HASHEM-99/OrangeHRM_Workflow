# browser_take_screenshot

args: {"filename":"evidence\\m1\\02-module-tour\\my-info.png","fullPage":true}

### Result
- [Screenshot of full page](evidence\m1\02-module-tour\my-info.png)
### Ran Playwright code
```js
// Screenshot full page and save it as evidence\m1\02-module-tour\my-info.png
await page.screenshot({
  fullPage: true,
  path: 'evidence\\m1\\02-module-tour\\my-info.png',
  scale: 'css',
  type: 'png'
});
```

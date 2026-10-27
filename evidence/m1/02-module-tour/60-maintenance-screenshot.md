# browser_take_screenshot

args: {"filename":"evidence\\m1\\02-module-tour\\maintenance.png","fullPage":true}

### Result
- [Screenshot of full page](evidence\m1\02-module-tour\maintenance.png)
### Ran Playwright code
```js
// Screenshot full page and save it as evidence\m1\02-module-tour\maintenance.png
await page.screenshot({
  fullPage: true,
  path: 'evidence\\m1\\02-module-tour\\maintenance.png',
  scale: 'css',
  type: 'png'
});
```

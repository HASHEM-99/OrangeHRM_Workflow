# browser_take_screenshot

args: {"filename":"evidence\\m1\\02-module-tour\\time.png","fullPage":true}

### Result
- [Screenshot of full page](evidence\m1\02-module-tour\time.png)
### Ran Playwright code
```js
// Screenshot full page and save it as evidence\m1\02-module-tour\time.png
await page.screenshot({
  fullPage: true,
  path: 'evidence\\m1\\02-module-tour\\time.png',
  scale: 'css',
  type: 'png'
});
```

# browser_take_screenshot

args: {"filename":"evidence\\m3\\01-needs-review-exploration\\email-config.png","fullPage":true}

### Result
- [Screenshot of full page](evidence\m3\01-needs-review-exploration\email-config.png)
### Ran Playwright code
```js
// Screenshot full page and save it as evidence\m3\01-needs-review-exploration\email-config.png
await page.screenshot({
  fullPage: true,
  path: 'evidence\\m3\\01-needs-review-exploration\\email-config.png',
  scale: 'css',
  type: 'png'
});
```

# browser_take_screenshot

args: {"filename":"evidence\\m3\\01-needs-review-exploration\\org-general.png","fullPage":true}

### Result
- [Screenshot of full page](evidence\m3\01-needs-review-exploration\org-general.png)
### Ran Playwright code
```js
// Screenshot full page and save it as evidence\m3\01-needs-review-exploration\org-general.png
await page.screenshot({
  fullPage: true,
  path: 'evidence\\m3\\01-needs-review-exploration\\org-general.png',
  scale: 'css',
  type: 'png'
});
```

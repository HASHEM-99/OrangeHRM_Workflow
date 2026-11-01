# browser_take_screenshot

args: {"filename":"evidence/m3/01-needs-review-exploration/nosession-users.png"}

### Result
- [Screenshot of viewport](evidence\m3\01-needs-review-exploration\nosession-users.png)
### Ran Playwright code
```js
// Screenshot viewport and save it as evidence\m3\01-needs-review-exploration\nosession-users.png
await page.screenshot({
  path: 'evidence\\m3\\01-needs-review-exploration\\nosession-users.png',
  scale: 'css',
  type: 'png'
});
```

# browser_type

args: {"element":".oxd-input-group:has(label:text-matches(\"^Phone\\\\*?$\")) input","target":".oxd-input-group:has(label:text-matches(\"^Phone\\\\*?$\")) input","text":"abc-phone"}

### Ran Playwright code
```js
await page.locator('.oxd-input-group:has(label:text-matches("^Phone\\\\*?$")) input').fill('abc-phone');
```

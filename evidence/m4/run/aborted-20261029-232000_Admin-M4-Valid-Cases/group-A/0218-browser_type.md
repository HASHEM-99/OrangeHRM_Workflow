# browser_type

args: {"element":"input[type=\"password\"] >> nth=0","target":"input[type=\"password\"] >> nth=0","text":"Abcdef1"}

### Ran Playwright code
```js
await page.locator('input[type="password"]').first().fill('Abcdef1');
```

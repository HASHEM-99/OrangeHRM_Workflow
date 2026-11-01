# browser_type

args: {"element":"form:has(label:has-text(\"Minimum Salary\")) .oxd-input-group:has(label:text-matches(\"^Minimum Salary\\*?$\")) input","target":"form:has(label:has-text(\"Minimum Salary\")) .oxd-input-group:has(label:text-matches(\"^Minimum Salary\\*?$\")) input","text":"1000"}

### Ran Playwright code
```js
await page.locator('form:has(label:has-text("Minimum Salary")) .oxd-input-group:has(label:text-matches("^Minimum Salary\\*?$")) input').fill('1000');
```

# browser_type

args: {"element":"form:has(label:text-matches(\"^Name\\*?$\")) .oxd-input-group:has(label:text-matches(\"^Name\\*?$\")) input >> nth=0","target":"form:has(label:text-matches(\"^Name\\*?$\")) .oxd-input-group:has(label:text-matches(\"^Name\\*?$\")) input >> nth=0","text":"QA_AI_1030a_PayGrade_Ed"}

### Ran Playwright code
```js
await page.locator('form:has(label:text-matches("^Name\\*?$")) .oxd-input-group:has(label:text-matches("^Name\\*?$")) input').first().fill('QA_AI_1030a_PayGrade_Ed');
```

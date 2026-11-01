# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/i18n/languages?limit=50&offset=0&sortOrder=ASC&activeOnly=true', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": [
      {
        "id": 1,
        "name": "Chinese (Simplified, China) - 中文（简体，中国）",
        "code": "zh_Hans_CN"
      },
      {
        "id": 2,
        "name": "Chinese (Traditional, Taiwan) - 中文（繁體，台灣）",
        "code": "zh_Hant_TW"
      },
      {
        "id": 3,
        "name": "Dutch - Nederlands",
        "code": "nl"
      },
      {
        "id": 4,
        "name": "English (United States)",
        "code": "en_US"
      },
      {
        "id": 5,
        "name": "French - Français",
        "code": "fr"
      },
      {
        "id": 6,
        "name": "German - Deutsch",
        "code": "de"
      },
      {
        "id": 8,
        "name": "Spanish (Costa Rica) - Español (Costa Rica)",
        "code": "es_CR"
      },
      {
        "id": 7,
        "name": "Spanish - Español",
        "code": "es"
      },
      {
        "id": 464,
        "name": "Tamil (India) - தமிழ் (இந்தியா)",
        "code": "ta_IN"
      }
    ],
    "meta": {
      "total": 9
    },
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/i18n/languages?limit=50&offset=0&sortOrder=ASC&activeOnly=true\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/admin/viewSystemUsers', { method: 'GET', credentials: 'same-origin' }); const html = await r.text(); const pick = (n) => { const m = html.match(new RegExp(':' + n + '=\"([^\"]*)\"')); return m ? m[1].replace(/&quot;/g, '\"') : null; }; const u = await (await fetch('/web/index.php/api/v2/admin/users?limit=50&offset=0', { method: 'GET', credentials: 'same-origin' })).json(); const ids = JSON.parse(pick('unselectable-ids') || '[]'); const me = JSON.parse(pick('user') || 'null'); return { unselectableIds: ids, unselectableUsers: u.data.filter(x => ids.includes(x.id)).map(x => ({ id: x.id, userName: <REDACTED>"}

### Result
{
  "unselectableIds": [
    1,
    1
  ],
  "unselectableUsers": [
    {
      "id": 1,
      "userName": "Admin",
      "role": "Admin",
      "empNumber": 7
    }
  ],
  "loggedInUserProp": {
    "keys": [
      "firstName",
      "lastName",
      "profImgSrc",
      "hasPassword"
    ],
    "firstName": "manda"
  },
  "lowestUserId": 1,
  "totalUsers": 14
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/admin/viewSystemUsers\', { method: \'GET\', credentials: \'same-origin\' }); const html = await r.text(); const pick = (n) => { const m = html.match(new RegExp(\':\' + n + \'="([^"]*)"\')); return m ? m[1].replace(/&quot;/g, \'"\') : null; }; const u = await (await fetch(\'/web/index.php/api/v2/admin/users?limit=50&offset=0\', { method: \'GET\', credentials: \'same-origin\' })).json(); const ids = JSON.parse(pick(\'unselectable-ids\') || \'[]\'); const me = JSON.parse(pick(\'user\') || \'null\'); return { unselectableIds: ids, unselectableUsers: u.data.filter(x => ids.includes(x.id)).map(x => ({ id: x.id, userName: <REDACTED>
```

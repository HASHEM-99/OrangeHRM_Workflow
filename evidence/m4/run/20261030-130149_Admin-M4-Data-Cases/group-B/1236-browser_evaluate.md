# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/users?limit=50&username=QA_AI_1030a_ess2', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": [
      {
        "id": 138,
        "userName": "QA_AI_1030a_ess2",
        "deleted": false,
        "status": true,
        "employee": {
          "empNumber": 337,
          "employeeId": "0534",
          "firstName": "QA_AI_1030a",
          "middleName": "",
          "lastName": "Employee",
          "terminationId": null
        },
        "userRole": {
          "id": 2,
          "name": "ESS",
          "displayName": "ESS"
        }
      }
    ],
    "meta": {
      "total": 1
    },
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/users?limit=50&username=QA_AI_1030a_ess2\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/licenses?limit=500', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": [
      {
        "id": 1,
        "name": "Certified Digital Marketing Professional (CDMP)"
      },
      {
        "id": 2,
        "name": "Certified Information Security Manager (CISM)"
      },
      {
        "id": 3,
        "name": "Cisco Certified Network Associate (CCNA)"
      },
      {
        "id": 4,
        "name": "Cisco Certified Network Professional (CCNP)"
      },
      {
        "id": 5,
        "name": "Microsoft Certified Systems Engineer (MCSE)"
      },
      {
        "id": 6,
        "name": "PMI Agile Certified Practitioner (PMI-ACP)"
      },
      {
        "id": 7,
        "name": "QA_AI_1030a_License_Ed"
      }
    ],
    "meta": {
      "total": 7
    },
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/licenses?limit=500\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

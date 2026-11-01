# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/subunits', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": [
      {
        "id": 1,
        "name": "OrangeHRM",
        "unitId": "",
        "description": "",
        "level": 0,
        "left": 1,
        "right": 32
      },
      {
        "id": 2,
        "name": "Administration",
        "unitId": "100",
        "description": "IVS",
        "level": 1,
        "left": 2,
        "right": 3
      },
      {
        "id": 3,
        "name": "Engineering",
        "unitId": "",
        "description": "",
        "level": 1,
        "left": 4,
        "right": 11
      },
      {
        "id": 4,
        "name": "Development",
        "unitId": "",
        "description": "",
        "level": 2,
        "left": 5,
        "right": 6
      },
      {
        "id": 5,
        "name": "Quality Assurance",
        "unitId": "",
        "description": "",
        "level": 2,
        "left": 7,
        "right": 8
      },
      {
        "id": 6,
        "name": "TechOps",
        "unitId": "",
        "description": "",
        "level": 2,
        "left": 9,
        "right": 10
      },
      {
        "id": 7,
        "name": "Sales & Marketing",
        "unitId": "",
        "description": "",
        "level": 1,
        "left": 12,
        "right": 17
      },
      {
        "id": 8,
        "name": "Sales",
        "unitId": "",
        "description": "",
        "level": 2,
        "left": 13,
        "right": 14
      },
      {
        "id": 9,
        "name": "Marketing",
        "unitId": "",
        "description": "",
        "level": 2,
        "left": 15,
        "right": 16
      },
      {
        "id": 10,
        "name": "Client Services",
        "unitId": "",
        "description": "",
        "level": 1,
        "left": 18,
        "right": 21
      },
      {
        "id": 11,
        "name": "Technical Support",
        "unitId": "",
        "description": "",
        "level": 2,
        "left": 19,
        "right": 20
      },
      {
        "id": 12,
        "name": "Finance",
        "unitId": "",
        "description": "",
        "level": 1,
        "left": 22,
        "right": 23
      },
      {
        "id": 13,
        "name": "Human Resources",
        "unitId": "",
        "description": "",
        "level": 1,
        "left": 24,
        "right": 25
      },
      {
        "id": 15,
        "name": "hola",
        "unitId": "1",
        "description": "casos de prueba",
        "level": 1,
        "left": 26,
        "right": 27
      },
      {
        "id": 16,
        "name": "juan perez",
        "unitId": null,
        "description": null,
        "level": 1,
        "left": 28,
        "right": 29
      },
      {
        "id": 17,
        "name": "Human resource department",
        "unitId": "HR001",
        "description": "HR ",
        "level": 1,
        "left": 30,
        "right": 31
      }
    ],
    "meta": [],
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/subunits\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

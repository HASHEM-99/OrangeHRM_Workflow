# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/job-titles?limit=50&sortField=jt.jobTitleName&sortOrder=DESC', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": [
      {
        "id": 32,
        "title": "woho7",
        "description": null,
        "note": null,
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 4,
        "title": "VP - Sales & Marketing",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 5,
        "title": "VP - Client Services",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 19,
        "title": "Support Specialist",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 7,
        "title": "Software Engineer",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 6,
        "title": "Software Architect",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 15,
        "title": "Social Media Marketer",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 31,
        "title": "Senior Applications Analyst",
        "description": "hello good morning manager",
        "note": "Thanks for the jobtitle",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 13,
        "title": "Sales Representative",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 29,
        "title": "rsjsrii",
        "description": "dhhdhhddjdjdjjdjdj",
        "note": "dhhdhhddjdjdjjdjdj",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 26,
        "title": "qwer",
        "description": "hiii",
        "note": "123",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 8,
        "title": "QA Lead",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 9,
        "title": "QA Engineer",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 14,
        "title": "Pre-Sales Coordinator",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 25,
        "title": "Payroll Administrator",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 11,
        "title": "Network Administrator",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 10,
        "title": "IT Manager",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 30,
        "title": "HR specialist ",
        "description": "Managing HR operations and attendance ",
        "note": "HR ",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 23,
        "title": "HR Manager",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 24,
        "title": "HR Associate",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 18,
        "title": "Head of Support",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 21,
        "title": "Financial Analyst",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 20,
        "title": "Finance Manager",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 12,
        "title": "Database Administrator",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 17,
        "title": "Customer Success Manager",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 16,
        "title": "Content Specialist",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 3,
        "title": "Chief Technical Officer",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 2,
        "title": "Chief Financial Officer",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 1,
        "title": "Chief Executive Officer",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 28,
        "title": "Automaton Tester",
        "description": null,
        "note": null,
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      },
      {
        "id": 22,
        "title": "Account Assistant",
        "description": "",
        "note": "",
        "jobSpecification": {
          "id": null,
          "filename": null,
          "fileType": null,
          "fileSize": null
        }
      }
    ],
    "meta": {
      "total": 31
    },
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/job-titles?limit=50&sortField=jt.jobTitleName&sortOrder=DESC\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

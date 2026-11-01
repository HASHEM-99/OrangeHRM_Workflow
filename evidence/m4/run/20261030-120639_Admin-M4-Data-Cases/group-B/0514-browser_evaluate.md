# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/skills?limit=500', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": [
      {
        "id": 3,
        "name": "Content Creation",
        "description": "Marketing Skill"
      },
      {
        "id": 4,
        "name": "Copywriting",
        "description": "Marketing Skill"
      },
      {
        "id": 5,
        "name": "G Suite",
        "description": "Productivity Tools"
      },
      {
        "id": 6,
        "name": "Google Analytics",
        "description": "Marketing Skill"
      },
      {
        "id": 7,
        "name": "Java",
        "description": "Programming Language"
      },
      {
        "id": 8,
        "name": "JavaScript",
        "description": "Programming Language"
      },
      {
        "id": 9,
        "name": "JIRA",
        "description": "Project Management Tools"
      },
      {
        "id": 10,
        "name": "Office Suite",
        "description": "Productivity Tools"
      },
      {
        "id": 11,
        "name": "Perl",
        "description": "Programming Language"
      },
      {
        "id": 12,
        "name": "Photoshop",
        "description": "Graphic Design"
      },
      {
        "id": 13,
        "name": "PHP",
        "description": "Programming Language"
      },
      {
        "id": 14,
        "name": "Python",
        "description": "Programming Language"
      },
      {
        "id": 27,
        "name": "QA_AI_1030a_Skill_Ed",
        "description": "QA_AI test record"
      },
      {
        "id": 15,
        "name": "React Native",
        "description": "Programming Language"
      },
      {
        "id": 16,
        "name": "Ruby",
        "description": "Programming Language"
      },
      {
        "id": 17,
        "name": "Search Engine Optimization (SEO)",
        "description": "Marketing Skill"
      },
      {
        "id": 24,
        "name": "Seleniumwebdriver",
        "description": ""
      },
      {
        "id": 25,
        "name": "Skill-1793362420246",
        "description": null
      },
      {
        "id": 26,
        "name": "Skill-1793362461668",
        "description": null
      },
      {
        "id": 18,
        "name": "SQL",
        "description": "Programming Language"
      },
      {
        "id": 19,
        "name": "Swift",
        "description": "Programming Language"
      },
      {
        "id": 20,
        "name": "Trello",
        "description": "Project Management Tools"
      },
      {
        "id": 21,
        "name": "UI/UX Design",
        "description": "Graphic Design"
      },
      {
        "id": 22,
        "name": "Wireframing",
        "description": "Graphic Design"
      }
    ],
    "meta": {
      "total": 24
    },
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/skills?limit=500\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

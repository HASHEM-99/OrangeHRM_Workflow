# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/admin/viewSystemUsers', { method: 'GET', credentials: 'same-origin' }); const html = await r.text(); const hits = (html.match(/[^<>\\n]{0,100}demo[^<>\\n]{0,100}/gi) || []).slice(0, 20); const props = (html.match(/:[a-z-]+=\"/gi) || []).slice(0, 40); return { status: r.status, length: html.length, demoHits: hits, injectedProps: props }; }"}

### Result
{
  "status": 200,
  "length": 9803,
  "demoHits": [],
  "injectedProps": [
    ":sidepanel-menu-items=\"",
    ":topbar-menu-items=\"",
    ":user=\"",
    ":update-password-url=\"",
    ":permissions=\"",
    ":breadcrumb=\"",
    ":date-format=\"",
    ":show-upgrade=\"",
    ":unselectable-ids=\""
  ]
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/admin/viewSystemUsers\', { method: \'GET\', credentials: \'same-origin\' }); const html = await r.text(); const hits = (html.match(/[^<>\\n]{0,100}demo[^<>\\n]{0,100}/gi) || []).slice(0, 20); const props = (html.match(/:[a-z-]+="/gi) || []).slice(0, 40); return { status: r.status, length: html.length, demoHits: hits, injectedProps: props }; }');
```

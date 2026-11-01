# browser_evaluate

args: {"function":"() => { const rows = [...document.querySelectorAll(\".oxd-table-body .oxd-table-card\")]; const shown = rows.filter(r => { const w = r.querySelector(\".oxd-checkbox-wrapper, .oxd-checkbox-input\"); if (!w) return false; const s = getComputedStyle(w); return w.offsetParent !== null && s.visibility !== \"hidden\" && s.display !== \"none\" && s.opacity !== \"0\"; }); const hidden = rows.filter(r => !shown.includes(r)).map(r => (r.querySelector(\".oxd-table-cell:nth-child(2)\") || r).innerText.trim().split(\"\\n\")[0]); return JSON.stringify({ rows: rows.length, shown: shown.length, hidden }); }"}

### Result
"{\"rows\":19,\"shown\":19,\"hidden\":[]}"
### Ran Playwright code
```js
await page.evaluate('() => { const rows = [...document.querySelectorAll(".oxd-table-body .oxd-table-card")]; const shown = rows.filter(r => { const w = r.querySelector(".oxd-checkbox-wrapper, .oxd-checkbox-input"); if (!w) return false; const s = getComputedStyle(w); return w.offsetParent !== null && s.visibility !== "hidden" && s.display !== "none" && s.opacity !== "0"; }); const hidden = rows.filter(r => !shown.includes(r)).map(r => (r.querySelector(".oxd-table-cell:nth-child(2)") || r).innerText.trim().split("\\n")[0]); return JSON.stringify({ rows: rows.length, shown: shown.length, hidden }); }');
```

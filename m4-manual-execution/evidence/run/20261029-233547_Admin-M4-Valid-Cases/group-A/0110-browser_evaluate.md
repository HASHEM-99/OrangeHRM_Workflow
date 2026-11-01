# browser_evaluate

args: {"function":"() => { const rows = [...document.querySelectorAll(\".oxd-table-body .oxd-table-card\")]; const seen = (el, stop) => { for (let e = el; e && e !== stop; e = e.parentElement) { const s = getComputedStyle(e); if (s.visibility === \"hidden\" || s.display === \"none\" || Number(s.opacity) === 0) return false; } return true; }; const shown = rows.filter(r => { const w = r.querySelector(\".oxd-checkbox-input\"); return Boolean(w) && seen(w, r); }); const hidden = rows.filter(r => !shown.includes(r)).map(r => (r.querySelector(\".oxd-table-cell:nth-child(2)\") || r).innerText.trim().split(\"\\n\")[0]); return JSON.stringify({ rows: rows.length, shown: shown.length, hidden }); }"}

### Result
"{\"rows\":19,\"shown\":18,\"hidden\":[\"Admin\"]}"
### Ran Playwright code
```js
await page.evaluate('() => { const rows = [...document.querySelectorAll(".oxd-table-body .oxd-table-card")]; const seen = (el, stop) => { for (let e = el; e && e !== stop; e = e.parentElement) { const s = getComputedStyle(e); if (s.visibility === "hidden" || s.display === "none" || Number(s.opacity) === 0) return false; } return true; }; const shown = rows.filter(r => { const w = r.querySelector(".oxd-checkbox-input"); return Boolean(w) && seen(w, r); }); const hidden = rows.filter(r => !shown.includes(r)).map(r => (r.querySelector(".oxd-table-cell:nth-child(2)") || r).innerText.trim().split("\\n")[0]); return JSON.stringify({ rows: rows.length, shown: shown.length, hidden }); }');
```

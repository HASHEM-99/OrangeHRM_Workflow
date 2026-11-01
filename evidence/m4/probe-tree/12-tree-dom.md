# browser_evaluate

args: {"function":"() => { const t = document.querySelectorAll('.oxd-tree-node-toggle'); const n = t[0]; const node = n && n.closest('li'); return JSON.stringify({ toggles: t.length, toggleHtml: n ? n.outerHTML.slice(0, 300) : null, nodeHtml: node ? node.outerHTML.replace(/\\s+/g, ' ').slice(0, 1200) : null }); }"}

### Result
"{\"toggles\":3,\"toggleHtml\":\"<span data-v-1047d93f=\\\"\\\" class=\\\"oxd-tree-node-toggle\\\"><button data-v-f5c763eb=\\\"\\\" data-v-1047d93f=\\\"\\\" class=\\\"oxd-icon-button\\\" type=\\\"button\\\" role=\\\"none\\\"><i data-v-bddebfba=\\\"\\\" data-v-f5c763eb=\\\"\\\" class=\\\"oxd-icon bi-chevron-down\\\"></i></button></span>\",\"nodeHtml\":\"<li data-v-1047d93f=\\\"\\\" class=\\\"oxd-tree-node --parent\\\"><div data-v-1047d93f=\\\"\\\" class=\\\"--parent oxd-tree-node-wrapper\\\"><span data-v-1047d93f=\\\"\\\" class=\\\"oxd-tree-node-toggle\\\"><button data-v-f5c763eb=\\\"\\\" data-v-1047d93f=\\\"\\\" class=\\\"oxd-icon-button\\\" type=\\\"button\\\" role=\\\"none\\\"><i data-v-bddebfba=\\\"\\\" data-v-f5c763eb=\\\"\\\" class=\\\"oxd-icon bi-chevron-down\\\"></i></button></span><div data-v-1047d93f=\\\"\\\" class=\\\"oxd-tree-node-content\\\"><div data-v-8a31f039=\\\"\\\" data-v-1cc4d566=\\\"\\\" class=\\\"oxd-sheet oxd-sheet--rounded oxd-sheet--gutters oxd-sheet--pastel-white org-structure-card\\\"><div data-v-1cc4d566=\\\"\\\" class=\\\"org-name\\\">Engineering</div><!----></div><!----></div></div><div data-v-1047d93f=\\\"\\\" class=\\\"oxd-tree-node-liner\\\" style=\\\"height: 100%;\\\"></div><!----></li>\"}"
### Ran Playwright code
```js
await page.evaluate('() => { const t = document.querySelectorAll(\'.oxd-tree-node-toggle\'); const n = t[0]; const node = n && n.closest(\'li\'); return JSON.stringify({ toggles: t.length, toggleHtml: n ? n.outerHTML.slice(0, 300) : null, nodeHtml: node ? node.outerHTML.replace(/\\s+/g, \' \').slice(0, 1200) : null }); }');
```

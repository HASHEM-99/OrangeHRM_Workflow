# browser_snapshot

args: {"target":".oxd-input-group:has(label:text-matches(\"^Username\\*?$\"))"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f44e192]:
  - generic [ref=f44e193]: Username*
  - textbox [ref=f44e196]: abcd
  - generic [ref=f44e221]: Should be at least 5 characters
```

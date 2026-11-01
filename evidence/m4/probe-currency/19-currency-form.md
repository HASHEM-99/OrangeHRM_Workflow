# browser_snapshot

args: {"target":"form:has(label:has-text(\"Minimum Salary\"))"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/payGrade/1
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f3e225]:
  - generic [ref=f3e229]:
    - generic [ref=f3e230]: Currency*
    - generic [ref=f3e234] [cursor=pointer]:
      - generic [ref=f3e235]: "-- Select --"
      - generic [ref=f3e236]: 
  - generic [ref=f3e239]:
    - generic [ref=f3e241]:
      - generic [ref=f3e242]: Minimum Salary
      - textbox [ref=f3e245]
    - generic [ref=f3e247]:
      - generic [ref=f3e248]: Maximum Salary
      - textbox [ref=f3e251]
  - separator [ref=f3e252]
  - generic [ref=f3e253]:
    - paragraph [ref=f3e254]: "* Required"
    - button "Cancel" [ref=f3e255] [cursor=pointer]
    - button "Save" [ref=f3e256] [cursor=pointer]
```

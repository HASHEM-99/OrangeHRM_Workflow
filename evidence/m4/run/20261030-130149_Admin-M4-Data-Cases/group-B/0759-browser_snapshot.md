# browser_snapshot

args: {"target":"form:has(label:has-text(\"Minimum Salary\"))"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/payGrade/11
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f113e218]:
  - generic [ref=f113e222]:
    - generic [ref=f113e223]: Currency*
    - generic [ref=f113e227] [cursor=pointer]:
      - generic [ref=f113e228]: EUR - Euro
      - generic [ref=f113e229]: 
  - generic [ref=f113e232]:
    - generic [ref=f113e234]:
      - generic [ref=f113e235]: Minimum Salary
      - textbox [ref=f113e238]: "2000"
    - generic [ref=f113e240]:
      - generic [ref=f113e241]: Maximum Salary
      - textbox [ref=f113e244]: "1000"
      - generic [ref=f113e571]: Should be higher than Minimum Salary
  - separator [ref=f113e245]
  - generic [ref=f113e246]:
    - paragraph [ref=f113e247]: "* Required"
    - button "Cancel" [active] [ref=f113e248] [cursor=pointer]
    - button "Save" [ref=f113e249] [cursor=pointer]
```

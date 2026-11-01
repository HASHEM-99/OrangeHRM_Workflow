# browser_snapshot

args: {"target":"form:has(label:has-text(\"Minimum Salary\"))"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/payGrade/6
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f143e218]:
  - generic [ref=f143e222]:
    - generic [ref=f143e223]: Currency*
    - generic [ref=f143e227] [cursor=pointer]:
      - generic [ref=f143e228]: EUR - Euro
      - generic [ref=f143e229]: 
  - generic [ref=f143e232]:
    - generic [ref=f143e234]:
      - generic [ref=f143e235]: Minimum Salary
      - textbox [ref=f143e238]: "2000"
    - generic [ref=f143e240]:
      - generic [ref=f143e241]: Maximum Salary
      - textbox [ref=f143e244]: "1000"
      - generic [ref=f143e571]: Should be higher than Minimum Salary
  - separator [ref=f143e245]
  - generic [ref=f143e246]:
    - paragraph [ref=f143e247]: "* Required"
    - button "Cancel" [active] [ref=f143e248] [cursor=pointer]
    - button "Save" [ref=f143e249] [cursor=pointer]
```

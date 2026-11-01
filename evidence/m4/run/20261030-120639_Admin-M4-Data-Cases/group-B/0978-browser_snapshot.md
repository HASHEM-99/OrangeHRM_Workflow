# browser_snapshot

args: {"target":"form:has(label:has-text(\"Minimum Salary\"))"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/payGrade/6
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f145e229]:
  - generic [ref=f145e233]:
    - generic [ref=f145e234]: Currency*
    - textbox [disabled] [ref=f145e237]: Euro
  - generic [ref=f145e239]:
    - generic [ref=f145e241]:
      - generic [ref=f145e242]: Minimum Salary
      - textbox [ref=f145e245]: "1"
    - generic [ref=f145e247]:
      - generic [ref=f145e248]: Maximum Salary
      - textbox [ref=f145e251]: "999999999.99"
  - separator [ref=f145e252]
  - generic [ref=f145e253]:
    - paragraph [ref=f145e254]: "* Required"
    - button "Cancel" [active] [ref=f145e255] [cursor=pointer]
    - button "Save" [ref=f145e256] [cursor=pointer]
```

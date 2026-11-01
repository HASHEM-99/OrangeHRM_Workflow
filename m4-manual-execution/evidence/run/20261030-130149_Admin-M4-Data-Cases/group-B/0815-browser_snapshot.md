# browser_snapshot

args: {"target":"form:has(label:has-text(\"Minimum Salary\"))"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/payGrade/11
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f117e229]:
  - generic [ref=f117e233]:
    - generic [ref=f117e234]: Currency*
    - textbox [disabled] [ref=f117e237]: Euro
  - generic [ref=f117e239]:
    - generic [ref=f117e241]:
      - generic [ref=f117e242]: Minimum Salary
      - textbox [ref=f117e245]: "1"
    - generic [ref=f117e247]:
      - generic [ref=f117e248]: Maximum Salary
      - textbox [ref=f117e251]: "1.234"
      - generic [ref=f117e272]: Should be a valid number (xxx.xx)
  - separator [ref=f117e252]
  - generic [ref=f117e253]:
    - paragraph [ref=f117e254]: "* Required"
    - button "Cancel" [active] [ref=f117e255] [cursor=pointer]
    - button "Save" [ref=f117e256] [cursor=pointer]
```

# browser_snapshot

args: {"target":"form:has(label:has-text(\"Minimum Salary\"))"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/payGrade/11
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f115e229]:
  - generic [ref=f115e233]:
    - generic [ref=f115e234]: Currency*
    - textbox [disabled] [ref=f115e237]: Euro
  - generic [ref=f115e239]:
    - generic [ref=f115e241]:
      - generic [ref=f115e242]: Minimum Salary
      - textbox [ref=f115e245]: "1"
    - generic [ref=f115e247]:
      - generic [ref=f115e248]: Maximum Salary
      - textbox [ref=f115e251]: "999999999.99"
  - separator [ref=f115e252]
  - generic [ref=f115e253]:
    - paragraph [ref=f115e254]: "* Required"
    - button "Cancel" [active] [ref=f115e255] [cursor=pointer]
    - button "Save" [ref=f115e256] [cursor=pointer]
```

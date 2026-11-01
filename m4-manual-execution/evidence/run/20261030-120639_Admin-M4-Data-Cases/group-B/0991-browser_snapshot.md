# browser_snapshot

args: {"target":"form:has(label:has-text(\"Minimum Salary\"))"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/payGrade/6
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f146e229]:
  - generic [ref=f146e233]:
    - generic [ref=f146e234]: Currency*
    - textbox [disabled] [ref=f146e237]: Euro
  - generic [ref=f146e239]:
    - generic [ref=f146e241]:
      - generic [ref=f146e242]: Minimum Salary
      - textbox [ref=f146e245]: "1"
    - generic [ref=f146e247]:
      - generic [ref=f146e248]: Maximum Salary
      - textbox [ref=f146e251]: "1000000000"
      - generic [ref=f146e272]: Should be less than 1,000,000,000
  - separator [ref=f146e252]
  - generic [ref=f146e253]:
    - paragraph [ref=f146e254]: "* Required"
    - button "Cancel" [active] [ref=f146e255] [cursor=pointer]
    - button "Save" [ref=f146e256] [cursor=pointer]
```

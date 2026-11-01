# browser_snapshot

args: {"target":"form:has(label:has-text(\"Minimum Salary\"))"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/payGrade/11
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f116e229]:
  - generic [ref=f116e233]:
    - generic [ref=f116e234]: Currency*
    - textbox [disabled] [ref=f116e237]: Euro
  - generic [ref=f116e239]:
    - generic [ref=f116e241]:
      - generic [ref=f116e242]: Minimum Salary
      - textbox [ref=f116e245]: "1"
    - generic [ref=f116e247]:
      - generic [ref=f116e248]: Maximum Salary
      - textbox [ref=f116e251]: "1000000000"
      - generic [ref=f116e272]: Should be less than 1,000,000,000
  - separator [ref=f116e252]
  - generic [ref=f116e253]:
    - paragraph [ref=f116e254]: "* Required"
    - button "Cancel" [active] [ref=f116e255] [cursor=pointer]
    - button "Save" [ref=f116e256] [cursor=pointer]
```

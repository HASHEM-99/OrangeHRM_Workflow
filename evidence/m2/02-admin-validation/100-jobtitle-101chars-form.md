# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveJobTitle
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f16e156]:
  - generic [ref=f16e158]:
    - generic [ref=f16e159]: Job Title*
    - textbox [ref=f16e162]: QQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQ
    - generic [ref=f16e195]: Should not exceed 100 characters
  - generic [ref=f16e164]:
    - generic [ref=f16e165]: Job Description
    - textbox "Type description here" [active] [ref=f16e168]
  - generic [ref=f16e169]:
    - generic [ref=f16e170]:
      - generic [ref=f16e171]: Job Specification
      - generic [ref=f16e173]:
        - button "Choose File"
        - generic [ref=f16e174]:
          - generic [ref=f16e175] [cursor=pointer]: Browse
          - generic [ref=f16e176]: No file chosen
          - generic [ref=f16e177] [cursor=pointer]: 
    - paragraph [ref=f16e178]: Accepts up to 1MB
  - generic [ref=f16e180]:
    - generic [ref=f16e181]:
      - generic [ref=f16e182]: 
      - generic [ref=f16e183]: Note
    - textbox "Add note" [ref=f16e185]
  - separator [ref=f16e186]
  - generic [ref=f16e187]:
    - paragraph [ref=f16e188]: "* Required"
    - button "Cancel" [ref=f16e189] [cursor=pointer]
    - button "Save" [ref=f16e190] [cursor=pointer]
```

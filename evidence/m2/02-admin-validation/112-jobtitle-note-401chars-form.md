# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveJobTitle
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f18e156]:
  - generic [ref=f18e158]:
    - generic [ref=f18e159]: Job Title*
    - textbox [ref=f18e162]
  - generic [ref=f18e164]:
    - generic [ref=f18e165]: Job Description
    - textbox "Type description here" [ref=f18e168]
  - generic [ref=f18e169]:
    - generic [ref=f18e170]:
      - generic [ref=f18e171]: Job Specification
      - generic [ref=f18e173]:
        - button "Choose File"
        - generic [ref=f18e174]:
          - generic [ref=f18e175] [cursor=pointer]: Browse
          - generic [ref=f18e176]: No file chosen
          - generic [ref=f18e177] [cursor=pointer]: 
    - paragraph [ref=f18e178]: Accepts up to 1MB
  - generic [ref=f18e180]:
    - generic [ref=f18e181]:
      - generic [ref=f18e182]: 
      - generic [ref=f18e183]: Note
    - textbox "Add note" [ref=f18e185]: QQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQ
    - generic [ref=f18e195]: Should not exceed 400 characters
  - separator [ref=f18e186]
  - generic [ref=f18e187]:
    - paragraph [ref=f18e188]: "* Required"
    - button "Cancel" [active] [ref=f18e189] [cursor=pointer]
    - button "Save" [ref=f18e190] [cursor=pointer]
```

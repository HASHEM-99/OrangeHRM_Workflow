# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveJobTitle
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f17e156]:
  - generic [ref=f17e158]:
    - generic [ref=f17e159]: Job Title*
    - textbox [ref=f17e162]
  - generic [ref=f17e164]:
    - generic [ref=f17e165]: Job Description
    - textbox "Type description here" [ref=f17e168]: QQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQ
    - generic [ref=f17e195]: Should not exceed 400 characters
  - generic [ref=f17e169]:
    - generic [ref=f17e170]:
      - generic [ref=f17e171]: Job Specification
      - generic [ref=f17e173]:
        - button "Choose File" [active]
        - generic [ref=f17e174]:
          - generic [ref=f17e175] [cursor=pointer]: Browse
          - generic [ref=f17e176]: No file chosen
          - generic [ref=f17e177] [cursor=pointer]: 
    - paragraph [ref=f17e178]: Accepts up to 1MB
  - generic [ref=f17e180]:
    - generic [ref=f17e181]:
      - generic [ref=f17e182]: 
      - generic [ref=f17e183]: Note
    - textbox "Add note" [ref=f17e185]
  - separator [ref=f17e186]
  - generic [ref=f17e187]:
    - paragraph [ref=f17e188]: "* Required"
    - button "Cancel" [ref=f17e189] [cursor=pointer]
    - button "Save" [ref=f17e190] [cursor=pointer]
```

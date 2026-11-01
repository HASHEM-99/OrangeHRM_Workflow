# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveJobTitle
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f19e156]:
  - generic [ref=f19e158]:
    - generic [ref=f19e159]: Job Title*
    - textbox [ref=f19e162]: Account Assistant
    - generic [ref=f19e195]: Already exists
  - generic [ref=f19e164]:
    - generic [ref=f19e165]: Job Description
    - textbox "Type description here" [active] [ref=f19e168]
  - generic [ref=f19e169]:
    - generic [ref=f19e170]:
      - generic [ref=f19e171]: Job Specification
      - generic [ref=f19e173]:
        - button "Choose File"
        - generic [ref=f19e174]:
          - generic [ref=f19e175] [cursor=pointer]: Browse
          - generic [ref=f19e176]: No file chosen
          - generic [ref=f19e177] [cursor=pointer]: 
    - paragraph [ref=f19e178]: Accepts up to 1MB
  - generic [ref=f19e180]:
    - generic [ref=f19e181]:
      - generic [ref=f19e182]: 
      - generic [ref=f19e183]: Note
    - textbox "Add note" [ref=f19e185]
  - separator [ref=f19e186]
  - generic [ref=f19e187]:
    - paragraph [ref=f19e188]: "* Required"
    - button "Cancel" [ref=f19e189] [cursor=pointer]
    - button "Save" [ref=f19e190] [cursor=pointer]
```

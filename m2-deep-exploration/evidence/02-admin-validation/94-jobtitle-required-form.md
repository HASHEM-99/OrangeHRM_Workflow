# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveJobTitle
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f15e156]:
  - generic [ref=f15e158]:
    - generic [ref=f15e159]: Job Title*
    - textbox [ref=f15e162]
  - generic [ref=f15e164]:
    - generic [ref=f15e165]: Job Description
    - textbox "Type description here" [active] [ref=f15e168]
  - generic [ref=f15e169]:
    - generic [ref=f15e170]:
      - generic [ref=f15e171]: Job Specification
      - generic [ref=f15e173]:
        - button "Choose File"
        - generic [ref=f15e174]:
          - generic [ref=f15e175] [cursor=pointer]: Browse
          - generic [ref=f15e176]: No file chosen
          - generic [ref=f15e177] [cursor=pointer]: 
    - paragraph [ref=f15e178]: Accepts up to 1MB
  - generic [ref=f15e180]:
    - generic [ref=f15e181]:
      - generic [ref=f15e182]: 
      - generic [ref=f15e183]: Note
    - textbox "Add note" [ref=f15e185]
  - separator [ref=f15e186]
  - generic [ref=f15e187]:
    - paragraph [ref=f15e188]: "* Required"
    - button "Cancel" [ref=f15e189] [cursor=pointer]
    - button "Save" [ref=f15e190] [cursor=pointer]
```

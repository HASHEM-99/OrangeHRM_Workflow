# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveJobTitle
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f54e160]:
  - generic [ref=f54e162]:
    - generic [ref=f54e163]: Job Title*
    - textbox [ref=f54e166]
    - generic [ref=f54e199]: Required
  - generic [ref=f54e168]:
    - generic [ref=f54e169]: Job Description
    - textbox "Type description here" [ref=f54e172]
  - generic [ref=f54e173]:
    - generic [ref=f54e174]:
      - generic [ref=f54e175]: Job Specification
      - generic [ref=f54e177]:
        - button "Choose File"
        - generic [ref=f54e178]:
          - generic [ref=f54e179] [cursor=pointer]: Browse
          - generic [ref=f54e180]: No file chosen
          - generic [ref=f54e181] [cursor=pointer]: 
    - paragraph [ref=f54e182]: Accepts up to 1MB
  - generic [ref=f54e184]:
    - generic [ref=f54e185]:
      - generic [ref=f54e186]: 
      - generic [ref=f54e187]: Note
    - textbox "Add note" [ref=f54e189]
  - separator [ref=f54e190]
  - generic [ref=f54e191]:
    - paragraph [ref=f54e192]: "* Required"
    - button "Cancel" [ref=f54e193] [cursor=pointer]
    - button "Save" [active] [ref=f54e194] [cursor=pointer]
```

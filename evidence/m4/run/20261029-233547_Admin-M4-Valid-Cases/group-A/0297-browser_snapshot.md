# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveLocation
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f59e160]:
  - generic [ref=f59e164]:
    - generic [ref=f59e165]: Name*
    - textbox "Type here ..." [ref=f59e168]
    - generic [ref=f59e231]: Required
  - generic [ref=f59e170]:
    - generic [ref=f59e172]:
      - generic [ref=f59e173]: City
      - textbox "Type here ..." [ref=f59e176]
    - generic [ref=f59e178]:
      - generic [ref=f59e179]: State/Province
      - textbox "Type here ..." [ref=f59e182]
    - generic [ref=f59e184]:
      - generic [ref=f59e185]: Zip/Postal Code
      - textbox "Type here ..." [ref=f59e188]
    - generic [ref=f59e190]:
      - generic [ref=f59e191]: Country*
      - generic [ref=f59e195] [cursor=pointer]:
        - generic [ref=f59e196]: "-- Select --"
        - generic [ref=f59e197]: 
      - generic [ref=f59e232]: Required
    - generic [ref=f59e200]:
      - generic [ref=f59e201]: Phone
      - textbox "Type here ..." [ref=f59e204]
    - generic [ref=f59e206]:
      - generic [ref=f59e207]: Fax
      - textbox "Type here ..." [ref=f59e210]
    - generic [ref=f59e212]:
      - generic [ref=f59e213]: Address
      - textbox "Type here ..." [ref=f59e216]
    - generic [ref=f59e218]:
      - generic [ref=f59e219]: Notes
      - textbox "Type here ..." [ref=f59e222]
  - generic [ref=f59e223]:
    - paragraph [ref=f59e224]: "* Required"
    - button "Cancel" [ref=f59e225] [cursor=pointer]
    - button "Save" [active] [ref=f59e226] [cursor=pointer]
```

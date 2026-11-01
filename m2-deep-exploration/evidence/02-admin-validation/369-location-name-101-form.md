# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveLocation
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f59e156]:
  - generic [ref=f59e160]:
    - generic [ref=f59e161]: Name*
    - textbox "Type here ..." [ref=f59e164]: QQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQ
    - generic [ref=f59e227]: Should not exceed 100 characters
  - generic [ref=f59e166]:
    - generic [ref=f59e168]:
      - generic [ref=f59e169]: City
      - textbox "Type here ..." [active] [ref=f59e172]
    - generic [ref=f59e174]:
      - generic [ref=f59e175]: State/Province
      - textbox "Type here ..." [ref=f59e178]
    - generic [ref=f59e180]:
      - generic [ref=f59e181]: Zip/Postal Code
      - textbox "Type here ..." [ref=f59e184]
    - generic [ref=f59e186]:
      - generic [ref=f59e187]: Country*
      - generic [ref=f59e191] [cursor=pointer]:
        - generic [ref=f59e192]: "-- Select --"
        - generic [ref=f59e193]: 
    - generic [ref=f59e196]:
      - generic [ref=f59e197]: Phone
      - textbox "Type here ..." [ref=f59e200]
    - generic [ref=f59e202]:
      - generic [ref=f59e203]: Fax
      - textbox "Type here ..." [ref=f59e206]
    - generic [ref=f59e208]:
      - generic [ref=f59e209]: Address
      - textbox "Type here ..." [ref=f59e212]
    - generic [ref=f59e214]:
      - generic [ref=f59e215]: Notes
      - textbox "Type here ..." [ref=f59e218]
  - generic [ref=f59e219]:
    - paragraph [ref=f59e220]: "* Required"
    - button "Cancel" [ref=f59e221] [cursor=pointer]
    - button "Save" [ref=f59e222] [cursor=pointer]
```

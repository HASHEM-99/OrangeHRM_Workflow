# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveLocation
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f62e156]:
  - generic [ref=f62e160]:
    - generic [ref=f62e161]: Name*
    - textbox "Type here ..." [ref=f62e164]: Canadian Regional HQ
    - generic [ref=f62e227]: Already exists
  - generic [ref=f62e166]:
    - generic [ref=f62e168]:
      - generic [ref=f62e169]: City
      - textbox "Type here ..." [active] [ref=f62e172]
    - generic [ref=f62e174]:
      - generic [ref=f62e175]: State/Province
      - textbox "Type here ..." [ref=f62e178]
    - generic [ref=f62e180]:
      - generic [ref=f62e181]: Zip/Postal Code
      - textbox "Type here ..." [ref=f62e184]
    - generic [ref=f62e186]:
      - generic [ref=f62e187]: Country*
      - generic [ref=f62e191] [cursor=pointer]:
        - generic [ref=f62e192]: "-- Select --"
        - generic [ref=f62e193]: 
    - generic [ref=f62e196]:
      - generic [ref=f62e197]: Phone
      - textbox "Type here ..." [ref=f62e200]
    - generic [ref=f62e202]:
      - generic [ref=f62e203]: Fax
      - textbox "Type here ..." [ref=f62e206]
    - generic [ref=f62e208]:
      - generic [ref=f62e209]: Address
      - textbox "Type here ..." [ref=f62e212]
    - generic [ref=f62e214]:
      - generic [ref=f62e215]: Notes
      - textbox "Type here ..." [ref=f62e218]
  - generic [ref=f62e219]:
    - paragraph [ref=f62e220]: "* Required"
    - button "Cancel" [ref=f62e221] [cursor=pointer]
    - button "Save" [ref=f62e222] [cursor=pointer]
```

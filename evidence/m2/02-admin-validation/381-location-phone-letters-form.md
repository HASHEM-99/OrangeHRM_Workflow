# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveLocation
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f61e156]:
  - generic [ref=f61e160]:
    - generic [ref=f61e161]: Name*
    - textbox "Type here ..." [ref=f61e164]
  - generic [ref=f61e166]:
    - generic [ref=f61e168]:
      - generic [ref=f61e169]: City
      - textbox "Type here ..." [ref=f61e172]
    - generic [ref=f61e174]:
      - generic [ref=f61e175]: State/Province
      - textbox "Type here ..." [ref=f61e178]
    - generic [ref=f61e180]:
      - generic [ref=f61e181]: Zip/Postal Code
      - textbox "Type here ..." [ref=f61e184]
    - generic [ref=f61e186]:
      - generic [ref=f61e187]: Country*
      - generic [ref=f61e191] [cursor=pointer]:
        - generic [ref=f61e192]: "-- Select --"
        - generic [ref=f61e193]: 
    - generic [ref=f61e196]:
      - generic [ref=f61e197]: Phone
      - textbox "Type here ..." [ref=f61e200]: abc-phone
      - generic [ref=f61e227]: Allows numbers and only + - / ( )
    - generic [ref=f61e202]:
      - generic [ref=f61e203]: Fax
      - textbox "Type here ..." [active] [ref=f61e206]
    - generic [ref=f61e208]:
      - generic [ref=f61e209]: Address
      - textbox "Type here ..." [ref=f61e212]
    - generic [ref=f61e214]:
      - generic [ref=f61e215]: Notes
      - textbox "Type here ..." [ref=f61e218]
  - generic [ref=f61e219]:
    - paragraph [ref=f61e220]: "* Required"
    - button "Cancel" [ref=f61e221] [cursor=pointer]
    - button "Save" [ref=f61e222] [cursor=pointer]
```

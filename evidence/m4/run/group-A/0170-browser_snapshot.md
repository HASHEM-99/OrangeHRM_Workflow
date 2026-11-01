# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f42e160]:
  - generic [ref=f42e162]:
    - generic [ref=f42e164]:
      - generic [ref=f42e165]: User Role*
      - generic [ref=f42e169] [cursor=pointer]:
        - generic [ref=f42e170]: "-- Select --"
        - generic [ref=f42e171]: 
    - generic [ref=f42e174]:
      - generic [ref=f42e175]: Employee Name*
      - textbox "Type for hints..." [ref=f42e180]
    - generic [ref=f42e182]:
      - generic [ref=f42e183]: Status*
      - generic [ref=f42e187] [cursor=pointer]:
        - generic [ref=f42e188]: "-- Select --"
        - generic [ref=f42e189]: 
    - generic [ref=f42e192]:
      - generic [ref=f42e193]: Username*
      - textbox [ref=f42e196]
  - generic [ref=f42e198]:
    - generic [ref=f42e199]:
      - generic [ref=f42e200]:
        - generic [ref=f42e201]: Password*
        - textbox [ref=f42e204]
      - paragraph [ref=f42e205]: For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers
    - generic [ref=f42e207]:
      - generic [ref=f42e208]: Confirm Password*
      - textbox [ref=f42e211]
  - separator [ref=f42e212]
  - generic [ref=f42e213]:
    - paragraph [ref=f42e214]: "* Required"
    - button "Cancel" [ref=f42e215] [cursor=pointer]
    - button "Save" [ref=f42e216] [cursor=pointer]
```

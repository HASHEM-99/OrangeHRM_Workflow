# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployee
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f8e150]:
  - generic [ref=f8e151]:
    - generic [ref=f8e152]:
      - generic [ref=f8e154]:
        - button "Choose File"
        - generic [ref=f8e155]:
          - img "profile picture" [ref=f8e157]
          - button "" [ref=f8e158] [cursor=pointer]
      - paragraph [ref=f8e160]: "Accepts jpg, .png, .gif up to 1MB. Recommended dimensions: 200px X 200px"
    - generic [ref=f8e161]:
      - generic [ref=f8e162]:
        - generic [ref=f8e165]:
          - generic [ref=f8e166]: Employee Full Name*
          - generic [ref=f8e168]:
            - textbox "First Name" [ref=f8e171]
            - textbox "Middle Name" [ref=f8e174]
            - textbox "Last Name" [ref=f8e177]
        - generic [ref=f8e180]:
          - generic [ref=f8e181]: Employee Id
          - textbox [ref=f8e184]: "0488"
      - separator [ref=f8e185]
      - generic [ref=f8e186]:
        - paragraph [ref=f8e187]: Create Login Details
        - checkbox [checked] [ref=f8e190]
      - generic [ref=f8e202]:
        - generic [ref=f8e204]:
          - generic [ref=f8e205]: Username*
          - textbox [ref=f8e208]: Admin
          - generic [ref=f8e241]: Username already exists
        - generic [ref=f8e210]:
          - generic [ref=f8e211]: Status
          - generic [ref=f8e213]:
            - generic [ref=f8e217] [cursor=pointer]:
              - radio "Enabled" [checked] [active] [ref=f8e218]
              - text: Enabled
            - generic [ref=f8e223] [cursor=pointer]:
              - radio "Disabled" [ref=f8e224]
              - text: Disabled
      - generic [ref=f8e227]:
        - generic [ref=f8e228]:
          - generic [ref=f8e229]:
            - generic [ref=f8e230]: Password*
            - textbox [ref=f8e233]
          - paragraph [ref=f8e234]: For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers
        - generic [ref=f8e236]:
          - generic [ref=f8e237]: Confirm Password*
          - textbox [ref=f8e240]
  - separator [ref=f8e192]
  - generic [ref=f8e193]:
    - paragraph [ref=f8e194]: "* Required"
    - button "Cancel" [ref=f8e195] [cursor=pointer]
    - button "Save" [ref=f8e196] [cursor=pointer]
```

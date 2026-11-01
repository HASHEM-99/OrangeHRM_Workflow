# browser_snapshot

args: {"target":".oxd-sidepanel-body"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f175e10]:
  - generic [ref=f175e11]:
    - generic [ref=f175e12]:
      - textbox "Search" [ref=f175e15]
      - button "" [ref=f175e16] [cursor=pointer]
    - separator [ref=f175e18]
  - list [ref=f175e19]:
    - listitem [ref=f175e20]:
      - link "PIM" [ref=f175e21] [cursor=pointer]:
        - /url: /web/index.php/pim/viewPimModule
    - listitem [ref=f175e36]:
      - link "Leave" [ref=f175e37] [cursor=pointer]:
        - /url: /web/index.php/leave/viewLeaveModule
    - listitem [ref=f175e41]:
      - link "Time" [ref=f175e42] [cursor=pointer]:
        - /url: /web/index.php/time/viewTimeModule
    - listitem [ref=f175e49]:
      - link "My Info" [ref=f175e50] [cursor=pointer]:
        - /url: /web/index.php/pim/viewMyDetails
    - listitem [ref=f175e57]:
      - link "Performance" [ref=f175e58] [cursor=pointer]:
        - /url: /web/index.php/performance/viewPerformanceModule
    - listitem [ref=f175e67]:
      - link "Dashboard" [ref=f175e68] [cursor=pointer]:
        - /url: /web/index.php/dashboard/index
    - listitem [ref=f175e72]:
      - link "Directory" [ref=f175e73] [cursor=pointer]:
        - /url: /web/index.php/directory/viewDirectory
    - listitem [ref=f175e77]:
      - link "Claim" [ref=f175e78] [cursor=pointer]:
        - /url: /web/index.php/claim/viewClaimModule
    - listitem [ref=f175e86]:
      - link "Buzz" [ref=f175e87] [cursor=pointer]:
        - /url: /web/index.php/buzz/viewBuzz
```

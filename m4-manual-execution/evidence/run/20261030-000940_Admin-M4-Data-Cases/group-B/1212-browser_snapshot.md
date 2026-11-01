# browser_snapshot

args: {"target":".oxd-sidepanel-body"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f172e10]:
  - generic [ref=f172e11]:
    - generic [ref=f172e12]:
      - textbox "Search" [ref=f172e15]
      - button "" [ref=f172e16] [cursor=pointer]
    - separator [ref=f172e18]
  - list [ref=f172e19]:
    - listitem [ref=f172e20]:
      - link "PIM" [ref=f172e21] [cursor=pointer]:
        - /url: /web/index.php/pim/viewPimModule
    - listitem [ref=f172e36]:
      - link "Leave" [ref=f172e37] [cursor=pointer]:
        - /url: /web/index.php/leave/viewLeaveModule
    - listitem [ref=f172e41]:
      - link "Time" [ref=f172e42] [cursor=pointer]:
        - /url: /web/index.php/time/viewTimeModule
    - listitem [ref=f172e49]:
      - link "My Info" [ref=f172e50] [cursor=pointer]:
        - /url: /web/index.php/pim/viewMyDetails
    - listitem [ref=f172e57]:
      - link "Performance" [ref=f172e58] [cursor=pointer]:
        - /url: /web/index.php/performance/viewPerformanceModule
    - listitem [ref=f172e67]:
      - link "Dashboard" [ref=f172e68] [cursor=pointer]:
        - /url: /web/index.php/dashboard/index
    - listitem [ref=f172e72]:
      - link "Directory" [ref=f172e73] [cursor=pointer]:
        - /url: /web/index.php/directory/viewDirectory
    - listitem [ref=f172e77]:
      - link "Claim" [ref=f172e78] [cursor=pointer]:
        - /url: /web/index.php/claim/viewClaimModule
    - listitem [ref=f172e86]:
      - link "Buzz" [ref=f172e87] [cursor=pointer]:
        - /url: /web/index.php/buzz/viewBuzz
```

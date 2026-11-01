| Case | Typed (field: value, truncated) | Message(s) shown | Strength label | Errors |
|---|---|---|---|---|
| user-username-required | – | Username: "Required" | – |  |
| user-username-4chars | Username: abcd | Username: "Should be at least 5 characters" | – |  |
| user-username-5chars | Username: qaaib | **none** | – |  |
| user-username-40chars | Username: qaaibbbbbbbb…(40 chars) | **none** | – |  |
| user-username-41chars | Username: qaaibbbbbbbb…(41 chars) | Username: "Should not exceed 40 characters" | – |  |
| user-username-existing | Username: Admin | Username: "Already exists" | – |  |
| user-password-short | Password: abc | Password: "Should have at least 7 characters" | Very Weak |  |
| user-password-lower8 | Password: abcdefgh | Password: "Your password must contain minimum 1 number" | Very Weak |  |
| user-password-nospecial | Password: Abcdefg1 | **none** | Weak |  |
| user-password-space | Password: Abc def1!x | Password: "Your password should not contain spaces" | Better |  |
| user-password-65chars | Password: Aa1!xxxxxxxx…(65 chars) | Password: "Should not exceed 64 characters" | Very Weak |  |
| user-password-mismatch | Password: Qa_Ai_Strong#2026; Confirm Password: Qa_Ai_Strong#2027 | Confirm Password: "Passwords do not match" | Strongest |  |
| user-employee-nomatch | Employee Name: zzqqxxnomatch | Employee Name: "Invalid" | – |  |
| jobtitle-required | – | **none** | – |  |
| jobtitle-101chars | Job Title: QQQQQQQQQQQQ…(101 chars) | Job Title: "Should not exceed 100 characters" | – |  |
| jobtitle-desc-401chars | Job Description: QQQQQQQQQQQQ…(401 chars) | Job Description: "Should not exceed 400 characters" | – |  |
| jobtitle-note-401chars | Note: QQQQQQQQQQQQ…(401 chars) | Note: "Should not exceed 400 characters" | – |  |
| jobtitle-existing | Job Title: Account Assistant | Job Title: "Already exists" | – |  |
| paygrade-required | – | **none** | – |  |
| paygrade-over-100 | Name: QQQQQQQQQQQQ…(101 chars) | Name: "Should not exceed 50 characters" | – |  |
| paygrade-at-100 | Name: QQQQQQQQQQQQ…(100 chars) | Name: "Should not exceed 50 characters" | – |  |
| empstatus-required | – | **none** | – |  |
| empstatus-over-50 | Name: QQQQQQQQQQQQ…(51 chars) | Name: "Should not exceed 50 characters" | – |  |
| empstatus-at-50 | Name: QQQQQQQQQQQQ…(50 chars) | **none** | – |  |
| empstatus-existing | Name: Freelance | Name: "Already exists" | – |  |
| jobcategory-required | – | **none** | – |  |
| jobcategory-over-50 | Name: QQQQQQQQQQQQ…(51 chars) | Name: "Should not exceed 50 characters" | – |  |
| jobcategory-at-50 | Name: QQQQQQQQQQQQ…(50 chars) | **none** | – |  |
| jobcategory-existing | Name: Craft Workers | Name: "Already exists" | – |  |
| workshift-required | From: 09:00 AM; To: 05:00 PM | **none** | – |  |
| workshift-over-50 | Shift Name: QQQQQQQQQQQQ…(51 chars); From: 09:00 AM; To: 05:00 PM | Shift Name: "Should not exceed 50 characters" | – |  |
| workshift-at-50 | Shift Name: QQQQQQQQQQQQ…(50 chars); From: 09:00 AM; To: 05:00 PM | **none** | – |  |
| workshift-existing | Shift Name: General; From: 09:00 AM; To: 05:00 PM | Shift Name: "Already exists" | – |  |
| skill-required | – | **none** | – |  |
| skill-over-120 | Name: QQQQQQQQQQQQ…(121 chars) | Name: "Should not exceed 120 characters" | – |  |
| skill-at-120 | Name: QQQQQQQQQQQQ…(120 chars) | **none** | – |  |
| skill-existing | Name: Content Creation | Name: "Already exists" | – |  |
| education-required | – | **none** | – |  |
| education-over-100 | Level: QQQQQQQQQQQQ…(101 chars) | Level: "Should not exceed 100 characters" | – |  |
| education-at-100 | Level: QQQQQQQQQQQQ…(100 chars) | **none** | – |  |
| education-existing | Level: Bachelor's Degree | Level: "Already exists" | – |  |
| license-required | – | **none** | – |  |
| license-over-100 | Name: QQQQQQQQQQQQ…(101 chars) | Name: "Should not exceed 100 characters" | – |  |
| license-at-100 | Name: QQQQQQQQQQQQ…(100 chars) | **none** | – |  |
| language-required | – | Name: "Required" | – |  |
| language-over-120 | Name: QQQQQQQQQQQQ…(121 chars) | Name: "Should not exceed 120 characters" | – |  |
| language-at-120 | Name: QQQQQQQQQQQQ…(120 chars) | **none** | – |  |
| language-existing | Name: Arabic | Name: "Already exists" | – |  |
| membership-required | – | **none** | – |  |
| membership-over-100 | Name: QQQQQQQQQQQQ…(101 chars) | Name: "Should not exceed 50 characters" | – |  |
| membership-at-100 | Name: QQQQQQQQQQQQ…(100 chars) | Name: "Should not exceed 50 characters" | – |  |
| membership-existing | Name: ACCA | Name: "Already exists" | – |  |
| nationality-required | – | **none** | – |  |
| nationality-over-100 | Name: QQQQQQQQQQQQ…(101 chars) | Name: "Should not exceed 100 characters" | – |  |
| nationality-at-100 | Name: QQQQQQQQQQQQ…(100 chars) | **none** | – |  |
| nationality-existing | Name: Afghan | Name: "Already exists" | – |  |
| workshift-end-before-start | From: 05:00 PM; To: 09:00 AM | To: "To time should be after from time" | – |  |
| location-name-101 | Name: QQQQQQQQQQQQ…(101 chars) | Name: "Should not exceed 100 characters" | – |  |
| location-zip-31 | Zip/Postal Code: "11111111111…(33 chars) | Zip/Postal Code: "Should not exceed 30 characters" | – |  |
| location-phone-letters | Phone: abc-phone | Phone: "Allows numbers and only + - / ( )" | – |  |
| location-name-existing | Name: Canadian Regional HQ | Name: "Already exists" | – |  |
| skill-desc-401 | Description: QQQQQQQQQQQQ…(401 chars) | Description: "Should not exceed 400 characters" | – |  |

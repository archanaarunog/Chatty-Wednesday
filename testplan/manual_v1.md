# Test Plan: Chatty Wednesday

## 1. Introduction & Scope
The purpose of this test plan is to validate all core features implemented in Phase 1 of Chatty Wednesday before initial deployment (V1). The focus is on manual testing to ensure reliability and usability.

**Features/components to be tested:**
- Group join and creation
- Sending and receiving messages
- Chat history for new joiners
- UI elements (send button, message cards, back button)

**Out-of-scope:**
- Full user authentication (only username is taken for now)
- Sending messages by pressing Enter (planned for Phase 2)

## 2. Test Strategy & Approach
- Manual testing only for Phase 1
- Prepare basic smoke, sanity, and regression tests
- Tools: browser (Chrome, Firefox), Node.js, VS Code

## 3. Test Scenarios & Cases
Detailed scenarios and step-by-step test cases are listed in the "Manual Test Plan" section below.

## 4. Test Data
- Sample group names and passwords
- Usernames (including edge cases: empty, duplicate, special characters)
- Message content (normal, empty, long, special characters)

## 5. Environment & Setup
- Hardware: Any laptop/desktop
- Software: Node.js, browser (Chrome/Firefox), VS Code
- Setup: Follow deployment instructions in project docs

## 6. Roles & Responsibilities
- Tester: Self (project owner)
- Review: Self-review (white-box and black-box)

## 7. Schedule & Milestones
- Testing to be completed before initial deployment of V1
- Key deliverable: Stable, bug-free chat app ready for users

## 8. Defect Management
- Track bugs in a text file, spreadsheet, or GitHub Issues
- Review and resolve all issues before deployment

## 9. Reporting & Metrics
- Document test results in this test plan or a separate results file
- Summarize pass/fail status and major issues

## 10. Risks & Mitigation
- Risks: Missed edge cases, limited device/browser coverage, lack of automation
- Mitigation: Thorough manual testing, test on multiple browsers/devices, plan for future automation

## 11. Sign-off Criteria
- All core features work as described
- No critical bugs remain
- All manual test scenarios pass
- Ready for initial deployment

---

# Manual Test Plan: Chatty Wednesday

## Scope
Manual testing of all core chat features, UI, error handling, and edge cases for Phase 1.

## Test Scenarios & Cases

### 1. Group Join/Create
- Join an existing group with correct password (should succeed)
- Attempt to join with incorrect password (should show error)
- Create a new group and join (should succeed)
- Attempt to join with empty group name (should be blocked)

### 2. Messaging
- Send a message (should appear as "You" in chat)
- Receive message from another user (should show sender’s name)
- New user joins group (should see chat history)
- No duplicate messages

### 3. UI/UX
- Send button disables when input is empty
- Input autofocuses on page load
- Message cards show author and timestamp
- Back button returns to join page

### 4. Error Handling
- Failed join shows user-friendly error
- Server errors handled gracefully (no crash)

### 5. Security
- Input is sanitized (no XSS)

### 6. Mobile/Responsive
- Layout adapts to small screens

## Steps
- Start server
- Open two tabs, join same group, test messaging
- Try edge cases above

## Expected Results
- All features work as described
- No crashes or unhandled errors

---

# Automation Plan (Preview)
- Add automated tests for API endpoints
- Add UI automation for chat flows
- Integrate with CI/CD

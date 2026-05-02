# Shared Wisdom & Patterns

Knowledge base of patterns, best practices, and lessons learned by the ChattyWednesday Squad.

## Communication Patterns

### When the Backend is Slow to Deliver

**Pattern**: Trinity (Frontend) waits for Cypher (Backend) APIs

**Solution**:
1. Create mock API endpoints with static data
2. Trinity works with mocks in parallel
3. Cypher delivers real endpoints progressively
4. Switch from mock to real incrementally

**Result**: No blocking, parallel progress

---

### Cross-Agent Handoff

**Pattern**: Trinity finishes frontend, now Morpheus needs to test it

**Best Practice**:
1. Trinity creates feature branch with all changes
2. Posts branch name in #testing or squad message
3. Shares quick summary of "here's what changed"
4. Morpheus checks out branch and tests
5. Reports results in decisions log

**Avoid**: Waiting for "it's ready", just hand over working code

---

## Frontend Patterns

### Chat Message Component Example

```jsx
// What Trinity should build
const MessageList = ({ messages }) => (
  <div className="messages">
    {messages.map(msg => (
      <div key={msg.id} className="message">
        <div className="author">{msg.author}</div>
        <div className="text">{msg.text}</div>
        <div className="time">{msg.timestamp}</div>
      </div>
    ))}
  </div>
);
```

### Don't Forget Mobile

- Test at 375px width (iPhone SE)
- Test at 768px width (iPad)
- Ensure touch targets > 44px
- Handle long strings without breaking layout

---

## Backend Patterns

### API Response Format

```json
{
  "data": {
    "message": {
      "id": 1,
      "text": "Hello",
      "author": "neo",
      "timestamp": "2026-05-02T09:30:45Z"
    }
  },
  "meta": {
    "timestamp": "2026-05-02T09:30:45Z",
    "version": "1.0"
  }
}
```

### Error Response Format

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid message text",
    "details": {
      "field": "text",
      "reason": "Cannot be empty"
    }
  }
}
```

### Database Connection

Always use connection pooling:

```javascript
// Connection pool (2-10 connections)
const pool = new Pool({
  min: 2,
  max: 10
});

// Query with timeout
const result = await pool.query(query, params, {
  timeout: 5000
});
```

---

## Testing Patterns

### What Morpheus Should Test First

1. **Happy Path**: Send message → received and displayed
2. **Auth**: Login → token → protected endpoint
3. **Validation**: Empty message → error
4. **Edge Case**: Very long message → handled
5. **Failure**: Server down → graceful error

### Test Data Helpers

```javascript
// Create mock user
const mockUser = { id: 1, name: "neo", email: "neo@example.com" };

// Create mock message
const mockMessage = { 
  id: 1, 
  text: "Hello", 
  author: "neo",
  timestamp: new Date().toISOString() 
};
```

---

## Deployment Patterns

### Tank's Deployment Checklist

1. Code reviewed ✓
2. Tests passing ✓
3. Docker build successful ✓
4. Environment variables set ✓
5. Database migrations applied ✓
6. Health check returns 200 ✓
7. Smoke tests pass ✓

**Only then**: Deploy to production

---

## Bug Fixing Flow

### Agent Smith's Process

1. **Report received**: Morpheus → Agent Smith
2. **Verify**: Try to reproduce locally
3. **Debug**: Add console logs, use debugger
4. **Fix**: Minimal change, test locally
5. **Verify**: Run full test suite
6. **PR**: Code review with Apoc
7. **Done**: Morpheus verifies in staging

---

## Documentation Patterns

### API Doc Template (Oracle)

```markdown
## POST /api/messages

Send a new message to the chat.

### Request

**Body**:
```json
{
  "text": "string (required, max 1000 chars)",
  "userId": "number (required)"
}
```

### Response

**Success (200)**:
```json
{
  "id": 1,
  "text": "Hello",
  "userId": 123,
  "timestamp": "2026-05-02T09:30:45Z"
}
```

**Error (400)**:
```json
{
  "error": "Text is required"
}
```

### Example

```bash
curl -X POST http://localhost:3000/api/messages \
  -H "Content-Type: application/json" \
  -d '{"text": "Hi team!", "userId": 1}'
```
```

---

## Common Mistakes to Avoid

### Frontend (Trinity)

❌ **Don't**: Write inline styles
✓ **Do**: Use CSS classes in main.css

❌ **Don't**: Hardcode API URLs
✓ **Do**: Use environment variables

❌ **Don't**: Forget error states
✓ **Do**: Show loading, error, success states

### Backend (Cypher)

❌ **Don't**: Trust user input
✓ **Do**: Validate all inputs

❌ **Don't**: Log sensitive data
✓ **Do**: Log only safe information

❌ **Don't**: Forget database indexes
✓ **Do**: Index frequently queried columns

### Testing (Morpheus)

❌ **Don't**: Test implementation details
✓ **Do**: Test user-facing behavior

❌ **Don't**: Wait for "done" to test
✓ **Do**: Test as code is written

❌ **Don't**: Ignore flaky tests
✓ **Do**: Fix root cause immediately

### Code Quality (Apoc)

❌ **Don't**: Let technical debt grow
✓ **Do**: Pay it down incrementally

❌ **Don't**: Approve duplication
✓ **Do**: Require DRY (Don't Repeat Yourself)

❌ **Don't**: Merge low-coverage PRs
✓ **Do**: Maintain 80%+ coverage

---

## Success Stories

### Example 1: Fast Frontend-Backend Integration

**What worked**:
- Cypher created OpenAPI spec first
- Trinity generated mocks from spec
- Parallel development for 2 hours
- Real API integration in final hour

**Time saved**: 1 hour of blocking wait

---

### Example 2: Bug Caught Early

**What worked**:
- Morpheus testing during development
- Found edge case in message handling
- Agent Smith fixed before production
- Zero production incidents

**Cost avoided**: Customer report + emergency fix

---

## Team Strengths

- **Trinity**: Fast UI iteration, responsive design
- **Cypher**: Solid API design, performance focus
- **Morpheus**: Catches edge cases, quality advocate
- **Agent Smith**: Root cause analysis, preventive mindset
- **Oracle**: Clear communication, comprehensive docs
- **Tank**: Reliable deployments, zero-downtime passion
- **Apoc**: Standards enforcement, quality gates
- **Neo**: Unblocking obstacles, strategic direction

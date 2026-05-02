# ChattyWednesday Squad — Matrix-Themed AI Agent Team

Welcome to the ChattyWednesday project squad! This is a **Matrix-themed AI agent team** coordinated through GitHub Copilot to rapidly mature the ChattyWednesday project from initial concept to production-ready in 4-hour sprint cycles.

## 🟢 Quick Start

### Team Members (Matrix Characters)

| Character | Role | Focus |
|-----------|------|-------|
| **🔴 Neo** | Lead / Project Manager | Strategic direction, coordination |
| **👰 Trinity** | Senior Frontend Developer | UI/UX, Chat interface |
| **🕵️ Cypher** | Backend Developer | APIs, Database, Server logic |
| **🧙 Morpheus** | Test Analyst / QA Lead | Testing, quality validation |
| **❌ Agent Smith** | Bug Fixer / Maintenance | Bugs, technical debt |
| **🎱 Oracle** | Documentation Specialist | Docs, knowledge management |
| **⚙️ Tank** | DevOps / Infrastructure | Docker, CI/CD, deployment |
| **📋 Apoc** | Code Reviewer / Quality Gate | Code quality, standards |

### How to Work With the Squad

1. **Describe what you need**: "I need the frontend styled and backend APIs working"
2. **Neo coordinates**: Breaks work into parallel tasks
3. **Agents execute**: Trinity, Cypher, Morpheus work simultaneously
4. **Integration**: Work is integrated, tested, reviewed continuously
5. **Result**: Production-ready code in 4 hours

## 📁 Squad Structure

```
.squad/
├── team.md                 # Full team roster and SDTLC rules
├── routing.md              # Who handles what type of work
├── decisions.md            # All strategic decisions logged
├── ceremonies.md           # Meetings, governance, rules
│
├── agents/                 # Individual agent charters
│   ├── neo_charter.md
│   ├── trinity_charter.md
│   ├── cypher_charter.md
│   ├── morpheus_charter.md
│   ├── agent_smith_charter.md
│   ├── oracle_charter.md
│   ├── tank_charter.md
│   └── apoc_charter.md
│
├── casting/
│   ├── policy.json         # Casting configuration
│   ├── registry.json       # Agent name registry
│   └── history.json        # Usage history
│
├── identity/
│   ├── now.md              # Current sprint focus
│   └── wisdom.md           # Shared patterns & learnings
│
├── skills/                 # Reusable expertise documents
├── log/                    # Session history and decisions
└── README.md               # This file
```

## 🎯 SDTLC Rules (Governance)

### Code Review Gates

Every change must pass these gates:

1. **Apoc** reviews code quality
2. **Morpheus** validates test coverage
3. **Oracle** checks documentation
4. **Tank** confirms deployment safety (for production)

**No commit to main without all approvals.**

### Priority System

| Level | SLA | Action |
|-------|-----|--------|
| **P0** | 15 min | All hands if needed, immediate escalation to Neo |
| **P1** | 1 hour | Assigned immediately, Neo checks at 60min mark |
| **P2** | 1 day | Assigned same sprint if capacity available |
| **P3** | Backlog | Picked up when capacity allows |

### Escalation Path

```
Agent notices blocker
    ↓ (Can't solve in 15 min)
Neo tries to unblock
    ↓ (Still blocked after 30 min)
Team huddle + decision
    ↓
Execute + log in decisions.md
```

## 📋 Daily Ceremonies

### 09:00 — Daily Standup *(15 min)*

**Participants**: All agents (optional but encouraged)

**Format** (per agent):
- "Yesterday I completed X"
- "Today I'm working on Y"  
- "Blocker: Z (if any)"

### Checkpoint *(As needed, max 10 min)*

Mid-sprint check-in to adjust course.

### T+3:00 — Integration Sprint

Final integration and testing before sprint end.

### T+3:45 — Review & Retrospective *(15 min)*

Demo completed work, log learnings in wisdom.md

## 🚀 Sprint Cycle (4 Hours)

```
T+0:00  Planning & Kickoff (15 min)
T+0:15  Parallel Development (1h 15min)
  - Trinity: Frontend work
  - Cypher: Backend work
  - Morpheus: Test planning
  - Agent Smith: Bug triage
  - Oracle: Documentation
  - Tank: Docker/CI-CD setup
  - Apoc: Standards setup

T+1:30  Checkpoint (10 min)
        Progress review, blocker resolution

T+1:40  Parallel Development Continues (1h 20min)
        Agents continue implementation

T+3:00  Integration Sprint (45 min)
  - Trinity/Cypher: Integrate frontend-backend
  - Morpheus: Run full test suite
  - Agent Smith: Fix any bugs found
  - Apoc: Code review pass
  - Oracle: Final documentation sync

T+3:45  Review & Retrospective (15 min)
        Demo, celebrate, log learnings

T+4:00  SPRINT COMPLETE
```

## 📖 Agent Charters

Each agent has a **charter** that defines:
- Their expertise and background
- Core responsibilities
- Success criteria
- Who they work with
- Focus areas for current sprint

See `.squad/agents/` for individual charters.

## 🤝 Working with Specific Agents

### Need Frontend Done?

→ **Trinity** (Senior Frontend Developer)

**What to tell her**:
"Build message display area with timestamps and user avatars"

**She'll need from you**:
- Design/mockup (or description of desired look)
- Message data structure from backend (Cypher)
- Any brand colors or fonts

**She provides**:
- Working, styled component
- Test coverage for component
- PR ready for Apoc review

---

### Need Backend Working?

→ **Cypher** (Backend Developer)

**What to tell him**:
"Create message endpoints: GET all, POST new, DELETE old"

**He'll need from you**:
- Expected data structure
- Response format
- Any filters/queries needed

**He provides**:
- Working APIs
- Database schema
- API documentation
- Test coverage

---

### Need Code Quality?

→ **Apoc** (Code Reviewer / Quality Gate)

**What to tell him**:
"Set up linting and code review process"

**He'll need from you**:
- Any existing code style guidelines
- Project standards preference

**He provides**:
- ESLint configuration
- Code review checklist
- Quality gates on CI/CD

---

### Need Full Testing?

→ **Morpheus** (Test Analyst / QA Lead)

**What to tell him**:
"Create test suite for chat functionality"

**He'll need from you**:
- Feature descriptions
- Acceptance criteria
- Access to dev environment

**He provides**:
- Comprehensive test cases
- Automated test suite
- Bug reports with priority

---

## 🔧 Key Commands

### See Current Sprint Focus

```bash
cat .squad/identity/now.md
```

### View Team Decisions

```bash
cat .squad/decisions.md
```

### Check Agent Charter

```bash
cat .squad/agents/[agent_name]_charter.md
```

### View Governance Rules

```bash
cat .squad/ceremonies.md
```

### Check Routing Rules

```bash
cat .squad/routing.md
```

## 📊 Success Metrics

**4-Hour Sprint Success** = All of these:

- [ ] No P0 blockers unaddressed
- [ ] All tests passing
- [ ] Frontend-backend integrated
- [ ] All code reviewed by Apoc
- [ ] Documentation updated
- [ ] Docker image builds
- [ ] Deployment-ready
- [ ] Zero unlogged decisions
- [ ] All agents documented learnings

## 💡 Common Patterns

### Fast Frontend-Backend Integration

1. Cypher creates API specification
2. Trinity generates mock from spec
3. Work proceeds in parallel
4. Real API plugged in incrementally

**Result**: No blocking, faster delivery

### Catching Bugs Early

1. Morpheus tests during development (not after)
2. Finds edge case in message handling
3. Agent Smith fixes before staging
4. Zero production incidents

**Result**: Better quality, faster fixes

### Smooth Code Review

1. Developer writes code with tests
2. Documentation included
3. Apoc reviews with checklist
4. Approved within 4 hours

**Result**: Fast iteration, high quality

## 🎓 Learning & Knowledge

### Shared Wisdom

See `.squad/identity/wisdom.md` for:
- Communication patterns that work
- Code examples for each role
- Common mistakes to avoid
- Success stories

### Team History

Each agent maintains a `history.md` documenting:
- What they learned this sprint
- Patterns they discovered
- Tips for next sprints
- Questions for next team

## 🆘 When Things Go Wrong

### If a Task is Blocked

1. Agent notifies Neo immediately
2. Neo tries to unblock within 15 minutes
3. If still blocked: team huddle
4. Decision made and logged

### If Tests Failing

Morpheus coordinates with developer to fix root cause, adds regression test.

### If Code Quality Issues Found

Apoc works with developer during review to raise standards.

### If Deployment Fails

Tank handles, documents what went wrong, prevents recurrence.

## 📞 Getting Help

**Who to ask**:

| Problem | Ask |
|---------|-----|
| "What's the priority?" | Neo |
| "How should I design this UI?" | Trinity |
| "How do I structure the API?" | Cypher |
| "Is this tested enough?" | Morpheus |
| "Is this code quality acceptable?" | Apoc |
| "Where should I document this?" | Oracle |
| "Can we deploy this?" | Tank |
| "What's causing this bug?" | Agent Smith |

## 🎬 Getting Started

To activate the Squad:

1. ✅ Squad structure created (you are here)
2. Review `.squad/team.md` for full roster
3. Read respective agent charters before asking them
4. Post your task to Neo
5. Neo breaks it into parallel work
6. Agents execute with full context
7. Complete your 4-hour sprint!

## 📝 Notes

- All decisions logged in `.squad/decisions.md`
- Agents learn per sprint in their `history.md`
- Knowledge compounds across sprints
- Commit `.squad/` folder to git (it persists across sessions)
- Anyone who clones gets the team with all their accumulated knowledge

---

**Last Updated**: 2026-05-02
**Squad Status**: Ready for activation
**Ready to begin? Tell Neo what you're building!**

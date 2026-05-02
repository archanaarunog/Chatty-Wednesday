# Squad Ceremonies & Governance

Rituals, meetings, and governance rules for the ChattyWednesday Squad.

## Daily Ceremonies

### 09:00 — Daily Standup (Quick Sync)

**Participants**: All agents (coordinated by Neo)

**Duration**: 15 minutes

**Agenda**:
- What each agent completed yesterday
- What each agent is working on today
- Blockers and escalations

**Format**:
```
Neo: Opens standup, checks status
[Each Agent]: "Completed X, working on Y, blocker: Z"
Neo: Addresses blockers, coordinates priorities
```

**Output**: Updated in `.squad/identity/now.md`

---

### 15:00 — Mid-Day Checkpoint (Optional)

**Participants**: Neo + agents with P0/P1 issues

**Duration**: 10 minutes

**Purpose**: Re-prioritize based on progress, adjust if needed

---

## Sprint Rituals (4-Hour Cycle)

### T+0:00 — Sprint Planning

**Participants**: Neo, leads from each domain

**Actions**:
- Review backlog
- Assign work based on priority and capacity
- Establish success criteria
- Communicate to team

**Owner**: Neo

**Output**: Sprint goals posted in `.squad/identity/now.md`

---

### T+1:30 — Mid-Sprint Check-In (Parallel Execution Continue)

**Participants**: All agents

**Actions**:
- Report progress
- Identify blockers early
- Coordinate dependencies
- Adjust if needed

**Owner**: Neo

**Format**: Quick written update in orchestration logs

---

### T+3:00 — Integration Sprint

**Participants**: Trinity, Cypher, Morpheus, Apoc, Oracle

**Actions**:
- Trinity: Integrate frontend updates
- Cypher: Integrate backend updates
- Morpheus: Run full test suite
- Apoc: Code review pass
- Oracle: Documentation sync

**Owner**: Neo (coordinates)

**Output**: All changes merged, tested, documented

---

### T+3:45 — Review & Retrospective

**Participants**: All agents

**Actions**:
- Demo completed work
- Celebrate wins
- Log lessons in wisdom.md
- Update agent history
- Plan next sprint

**Owner**: Neo

**Output**: Updated decisions.md, wisdom.md, history files

---

## Governance Rules

### SDTLC Code Review Gates

**Rule**: No commit to `main` without these approvals:

1. **Code Quality** (Apoc required)
   - Follows style guides
   - No obvious bugs
   - Reasonable test coverage
   - Documentation updated

2. **Test Coverage** (Morpheus required)
   - Relevant tests added
   - All tests passing
   - Coverage maintained or improved

3. **Documentation** (Oracle required)
   - README updated if needed
   - API docs accurate
   - Comments clear

4. **Deployment Safety** (Tank required for production)
   - Build passes
   - No breaking changes without versioning
   - Deployment checklist complete

### Priority Handling

**P0 (Critical)**:
- Assigned immediately
- All hands available if needed
- Escalates to Neo if stuck for 15 minutes
- Decision logged within 30 minutes

**P1 (High)**:
- Assigned within 30 minutes
- Neo checks progress at checkpoint
- Escalation at 60-minute mark

**P2 (Medium)**:
- Assigned same sprint if capacity
- Morpheus validates solution
- One-day SLA

**P3 (Low)**:
- Backlog planning
- Picked up when capacity available

### Escalation Policy

```
If Agent blocked for 15+ minutes →
  → Notify Neo immediately
  → Neo assesses and coordinates fix
  → If unresolved in 30min →
    → Team huddle
    → Decide → Execute → Log
```

### Knowledge Management

- Every agent writes `history.md` after each sprint
- Shared learnings go to `.squad/identity/wisdom.md`
- Decisions archived in this file
- Skill development logged in `.squad/skills/`

## Success Metrics (4-Hour Sprint)

- [ ] No P0 blockers at end of sprint
- [ ] All tests passing
- [ ] All code reviewed by Apoc
- [ ] Documentation updated
- [ ] Deployment-ready deliverables
- [ ] Zero unlogged decisions
- [ ] All agents documented learnings

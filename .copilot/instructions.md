# ChattyWednesday Copilot Configuration

This workspace is configured with a specialized **Squad Agent** for coordinated development.

## Available Agents

### squad — Matrix-themed Team Coordinator

The Squad agent coordinates 8 specialist agents working in parallel to rapidly mature the ChattyWednesday project.

**Use this agent when you want:**
- Rapid, coordinated development across multiple domains
- Parallel execution (frontend, backend, testing, deployment)
- Structured team processes with SDTLC governance
- 4-hour sprint cycles with quality gates

**Team members:**
- Neo (Lead/Coordinator)
- Trinity (Frontend Developer)
- Cypher (Backend Developer)  
- Morpheus (QA/Test Analyst)
- Agent Smith (Bug Fixer)
- Oracle (Documentation Specialist)
- Tank (DevOps/Infrastructure)
- Apoc (Code Reviewer/Quality Gate)

## How to Use Squad Agent

1. Select **squad** from agent dropdown in Copilot Chat
2. Describe what you're building: "I need production-ready chat app in 4 hours"
3. Squad will:
   - Decompose work into parallel tasks
   - Assign to appropriate specialists
   - Track progress hourly
   - Remove blockers immediately
   - Deliver integrated, tested, documented code

## Squad References

- `.squad/README.md` — Full Team documentation
- `.squad/team.md` — Team roster and governance
- `.squad/routing.md` — Who handles what
- `.squad/agents/` — Individual agent charters
- `.squad/ceremonies.md` — Meetings & processes
- `.squad/decisions.md` — Team decisions log
- `.squad/identity/now.md` — Current sprint focus
- `.squad/identity/wisdom.md` — Shared patterns

## Key Features

✅ **SDTLC Governance** — Code review gates, quality standards, security checks

✅ **Parallel Execution** — No serial bottlenecks, all specialists work simultaneously

✅ **Quality First** — Apoc ensures code quality, Morpheus validates testing

✅ **Knowledge Sharing** — Wisdom.md contains proven patterns and lessons

✅ **Transparent Decisions** — All decisions logged for accountability

## Quick Start

```
Choose Agent: squad
Tell Neo: "Build a production-ready chat app: responsive frontend, complete backend API, 80%+ test coverage, Docker-ready - 4 hours"

Squad will:
1. Plan work distribution (5 min)
2. Launch parallel development (1h 15min)
3. Check progress & unblock (10 min)
4. Continue development (1h 20min)
5. Integration sprint (45 min)
6. Final review & delivery (15 min)
```

## Configuration

This configuration is stored in:
- `.copilot/` — Copilot-specific configurations
- `.squad/` — Squad team state and documentation
- `.agent.md` — Squad agent definition

Both folders committed to git for persistence across sessions.

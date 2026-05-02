# ChattyWednesday Product Plan

## Vision
Create a private, accountability-focused chat app for two people that also functions as a life-transforming goal tracker.
The product should feel like a purpose-driven companion page: chat, shared goals, countdowns, and inspiring quotes.

## Target Use Case
- Two people working together on goals
- Daily accountability check-ins
- Tracking countdowns to milestones
- Keeping motivation high with curated quotes
- Minimal setup and smooth interaction

## MVP Feature List
### Core
- 2-person private chat room
- Shared goal board with title, target date, and status
- Countdown timer for the next milestone or deadline
- Message history persistence
- Simple name entry or login-like session name
- Rotating quote section with classic philosophers and modern productivity writers

### Accountability
- Add and edit goals together
- Daily progress update or status note
- Goal status labels: On track, Needs attention, Completed
- Shared activity summary visible in chat or sidebar

### UX
- Clean landing/chat page with strong visual focus on goals
- Prominent countdown widget
- Quote panel with rotating quote text and author
- Easy add-goal and update-status buttons
- Mobile-friendly layout with large tap targets

## Page Structure Ideas
### Main page sections
1. Header: app name, short purpose statement
2. Shared Goal Card: title, deadline, days remaining, progress status
3. Quote Panel: rotating quote + author, next/previous controls
4. Chat Window: messages, input, connection status
5. Quick Actions: add goal, update progress, mark complete

### Optional enhancements after MVP
- multiple quotes categories: philosophy, productivity, resilience
- daily reminder prompts
- small statistics card: streak days, completed goals
- simple notifications for unfinished check-ins

## Quote Content Strategy
- Use old philosophers for timeless insight
- Add Jordan Peterson for discipline / responsibility themes
- Add Oliver Burkeman for practical resilience and attention
- Keep quotes concise and actionable

## Free Deployment Plan
- Deploy on a free tier only: Render or Fly.io are both possible free options
- Keep server and frontend on same origin to avoid CORS complexity
- Use SQLite or JSON-based persistence for MVP
- No paid services required

## Review and Approval Rules
- No code commit or branch merge without your explicit sign-off
- Every change is proposed as a branch or draft PR
- I will ask for your review before any Git push or merge
- Product decisions remain under your control, with implementation aligned to your direction

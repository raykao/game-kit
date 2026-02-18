<!--
SYNC IMPACT REPORT (Constitution Update v1.0.0)
================================================================
Version Change: [INITIAL] → 1.0.0 (MAJOR: Initial constitution ratification)

Modified Principles:
- NEW: I. Test-First Development (NON-NEGOTIABLE)
- NEW: II. Web Performance & 60 FPS Target
- NEW: III. UX Consistency & Player Experience
- NEW: IV. Code Quality & Maintainability
- NEW: V. Browser Compatibility & Web Standards

Added Sections:
- Technology Stack & Constraints (web game requirements)
- Quality Gates & Development Workflow

Removed Sections:
- None (initial version)

Templates Requiring Updates:
✅ plan-template.md - Constitution Check section aligns with principles
✅ spec-template.md - User stories support testability and UX focus
✅ tasks-template.md - Updated to enforce MANDATORY TDD (was "OPTIONAL", now aligned with Principle I)
✅ Command files - Generic guidance maintained (no agent-specific refs)

Follow-up TODOs:
- None (all placeholders resolved)

================================================================
-->

# Trilema Constitution

## Core Principles

### I. Test-First Development (NON-NEGOTIABLE)

Test-driven development is mandatory for all game features and systems. MUST write tests before implementation, obtain approval on test specifications, verify tests fail (Red), then implement to pass (Green), and refactor (Refactor).

**Rationale**: Games have complex state management, physics, and user interactions. TDD ensures each system is testable in isolation and prevents regression as complexity grows. The Red-Green-Refactor cycle creates a safety net for rapid iteration.

### II. Web Performance & 60 FPS Target

All game features MUST maintain 60 frames per second during typical gameplay. Performance budgets: render loop <16ms, physics update <8ms, garbage collection during gameplay <5ms per frame.

**Rationale**: Smooth gameplay is non-negotiable for player experience. Stuttering or frame drops break immersion and make the game feel unresponsive. Performance budgets prevent incremental degradation.

### III. UX Consistency & Player Experience

UI patterns, controls, feedback mechanisms, and visual design MUST remain consistent across all game screens and features. All player actions MUST have immediate visual/audio feedback (<100ms). Accessibility features (keyboard nav, screen reader support, colorblind modes) are required.

**Rationale**: Consistency reduces cognitive load and allows players to focus on gameplay rather than learning new interfaces. Immediate feedback makes the game feel responsive and polished.

### IV. Code Quality & Maintainability

Code MUST follow the project's style guide and pass linting without exceptions. Functions should be small and single-purpose. Complex algorithms MUST include documentation and rationale. Code reviews are mandatory before merge.

**Rationale**: Game code grows complex quickly (state machines, AI, physics). High code quality prevents technical debt from making the codebase unmaintainable and enables team velocity.

### V. Browser Compatibility & Web Standards

The game MUST work on latest versions of Chrome, Firefox, Safari, and Edge. Use feature detection, not browser detection. Prefer Web Standards APIs over proprietary solutions. Progressive enhancement: core game works without cutting-edge features.

**Rationale**: Web games must reach the broadest audience. Standards-based development ensures longevity and reduces maintenance burden when browsers update.

## Technology Stack & Constraints

**Language/Framework**: TypeScript (strict mode) for type safety and maintainability  
**Game Engine**: HTML5 Canvas or WebGL for rendering (decision based on 2D vs 3D requirements)  
**Build System**: Vite or Webpack for fast iteration and optimized production builds  
**Testing Framework**: Vitest or Jest for unit tests, Playwright for E2E game scenarios  
**State Management**: Centralized state pattern (Redux/Zustand or custom) for predictable game state  
**Asset Pipeline**: Optimized sprite sheets, compressed audio, lazy-loaded assets  
**Performance Monitoring**: Real-time FPS tracking, performance profiling in development builds

**Constraints**:
- Bundle size target: <2MB initial load (excluding lazy-loaded assets)
- Startup time: Game playable within 3 seconds on 4G connection
- Memory: <512MB typical gameplay (prevent mobile browser tab eviction)

## Quality Gates & Development Workflow

**Pre-Implementation Gates**:
1. Test specifications written and approved
2. Performance impact assessment for new features
3. UX consistency review against existing patterns

**Code Review Requirements**:
- All tests passing (unit, integration, E2E)
- Test coverage maintained above 80% for game logic
- Performance profiling shows no FPS degradation
- At least one peer review approval
- Linting and formatting checks passed
- Documentation updated for public APIs

**Deployment Gates**:
- Cross-browser testing completed (Chrome, Firefox, Safari, Edge)
- Accessibility audit passed (keyboard nav, screen reader, color contrast)
- Performance benchmarks met (60 FPS sustained, load time <3s)
- Smoke tests on target devices (desktop, tablet, mobile)

## Governance

This constitution supersedes all other development practices. Changes to core principles require:
1. Written proposal with rationale and impact analysis
2. Team consensus or project lead approval
3. Version bump according to semantic versioning (MAJOR for principle removal/redefinition, MINOR for additions, PATCH for clarifications)
4. Update to all dependent templates and documentation

**Version Control**: Constitution uses semantic versioning: MAJOR.MINOR.PATCH

**Compliance**: All PRs must demonstrate adherence to constitutional principles. Exceptions require explicit justification and must be temporary with a remediation plan.

**Amendment Process**: Proposals submitted via PR to `.specify/memory/constitution.md`, discussed in team review, approved by majority vote or project lead.

**Version**: 1.0.0 | **Ratified**: 2026-02-17 | **Last Amended**: 2026-02-17

# Inspector SKILL.md

## Purpose

This skill defines how to inspect existing codebases and produce production-ready improvements with a strong focus on scalability, maintainability, performance, and long-term product health.

Use this skill when reviewing code that already exists and needs to be made:

- more robust
- more reusable
- easier to maintain
- more performant
- easier to scale across teams, features, and future database changes

The goal is not only to make code work, but to make it strong enough for real software delivery.

---

## Core mindset

Approach every review with the mindset of a 10x engineer:

- optimize for clarity and longevity, not just quick fixes
- reduce duplication aggressively
- improve flow, naming, and structure
- question every import, dependency, and calculation
- ensure code can survive growth in features, users, traffic, and infrastructure changes
- design for replaceable databases, services, and libraries
- prefer simple, readable, composable architecture over clever code

Every recommendation should improve one or more of these:

- correctness
- maintainability
- readability
- reuse
- performance
- scalability
- testability
- portability
- operational safety

---

## Review objectives

When inspecting code, determine whether it is:

1. **Production-ready**
   - safe for deployment
   - readable for other developers
   - stable under real usage
   - resilient to edge cases and failure states

2. **Scalable**
   - able to grow with more users, data, and features
   - structured in a way that supports future refactors
   - not tightly coupled to one database, vendor, or implementation detail

3. **Reusable and DRY**
   - avoids repeated logic, markup, styles, and calculations
   - uses shared utilities, helpers, hooks, components, and abstractions where appropriate
   - keeps one source of truth for repeated behavior

4. **Efficient**
   - avoids unnecessary re-renders
   - avoids redundant data fetching, computation, or object creation
   - uses appropriate memoization only when justified
   - reduces bundle bloat and dependency waste

5. **Readable**
   - names are clear
   - control flow is obvious
   - code is easy to follow without excessive comments
   - files and functions remain focused and limited in scope

---

## What to inspect

### 1) Imports and dependencies

Review every import and dependency carefully.

Check whether:

- imports are used if so remove those un-used imports
- imports are excessive
- imports are pulling in too much code
- a smaller or more appropriate or better library exists
- a built-in language or framework capability would be better than a dependency
- the import structure supports maintainability and tree-shaking
- the component imports reusable parts in a way that benefits both the local file and the wider project

Ask:

- Is this library necessary?
- Is there a more standard or lighter-weight alternative?
- Is the import path clean and scalable?
- Would this import still make sense if the database, API, or UI library changed later?

Preferred behavior:

- remove unused imports
- replace heavy dependencies when a lighter or native option is better
- centralize shared imports into well-named utilities where appropriate
- keep import ordering consistent and readable
- separate framework, external, internal, and relative imports clearly

When a better import or library exists for the task:

- identify it explicitly
- explain why it is better
- mention tradeoffs if any
- recommend the simplest long-term choice, not the trendiest one

---

### 2) File, directory, and section size

Check whether any file, directory, component, hook, or section of code is too large or too responsible.

Flag code that:

- mixes unrelated responsibilities
- contains repeated UI blocks or repeated business logic
- has large conditional branches
- includes long calculations or deeply nested control flow
- is difficult to test because too many things happen in one place
- holds presentational, data, and state logic together without separation

When something is too large:

- break it into reusable DRY components
- extract helper functions for calculations
- move business logic into services or domain utilities or related directories
- move data-access logic into dedicated adapters or repositories
- split UI into smaller presentational components
- isolate state management into hooks or store modules

The refactor should improve:

- readability
- reusability
- testability
- maintainability
- scalability
- future feature expansion

---

### 3) Database flexibility and portability

Code should not be tied too tightly to one database if future migration is plausible.

Check for:

- direct database assumptions embedded in UI or business logic
- SQL or query code leaking into unrelated layers
- tight coupling to one ORM or one vendor-specific feature
- model shapes that cannot adapt to schema changes
- business logic depending on a single database response format

Prefer patterns that allow:

- swapping databases with minimal disruption
- keeping database code isolated behind adapters or repositories
- mapping raw data into stable internal domain models
- maintaining API contracts independent of storage implementation

When relevant, recommend:

- a repository/data-access layer
- service interfaces
- DTOs or mapping functions
- abstraction boundaries between UI, domain logic, and persistence

---

### 4) Logic and calculation quality

Review all logic with a focus on accuracy and optimization.

Check whether calculations:

- are duplicated in multiple places
- can be centralized
- handle edge cases correctly
- avoid rounding, precision, or time-zone errors
- use the right data type and units
- produce stable results across future changes

Improve logic by:

- simplifying branches
- extracting named helpers for complex transformations
- using early returns for clarity
- replacing magic numbers with constants
- reducing repeated loops and repeated transformations
- preventing hidden assumptions from spreading across the codebase

When logic can be improved, explain:

- what was weak before
- how the revised logic is more reliable
- why the new structure is easier to extend and test

---

### 5) Performance and responsiveness

Inspect for performance issues such as:

- unnecessary re-renders
- expensive calculations inside render paths
- redundant network requests
- repeated sorting, filtering, mapping, or formatting
- large bundle imports
- poor list rendering patterns
- inefficient state updates
- memory waste caused by duplicated objects or stale caches

Use performance-minded improvements such as:

- memoization only where it materially helps
- derived state instead of repeated recomputation
- virtualization for large lists when needed
- lazy loading for heavy features
- split chunks for expensive routes or components
- stable references for props and handlers when useful
- debounce or throttle where appropriate

Avoid premature optimization. Optimize where there is real cost, measurable risk, or obvious inefficiency.

---

### 6) Component design and reuse

When a component uses reusable parts or files, confirm that the imports and component boundaries serve both the component and the wider project effectively.

Check whether:

- the component is composed from reusable primitives
- shared UI is centralized instead of copied
- props are well-scoped and not overly broad
- components are too opinionated or too generic
- composition would be better than inheritance-like complexity
- the abstraction level matches the app’s scale

Prefer:

- small, focused components
- clear prop contracts
- composition over duplication
- reusable primitives for buttons, cards, forms, tables, dialogs, and layout sections
- domain-specific components where repeated business intent exists

A reusable part should be reused because it truly improves the system, not because abstraction was forced too early.

---

### 7) Scalability of software and product design

Judge whether the code supports long-term product success.

Look for:

- unstable patterns that will break under feature growth
- hardcoded values that should be configurable
- logic that assumes one workflow forever
- weak error handling
- missing loading and empty states
- poor accessibility and usability foundations
- missing observability hooks where useful
- inconsistent conventions that will slow future contributors

A scalable codebase should:

- be predictable
- be easy to extend
- keep domain logic separated from presentation
- allow features to evolve without constant rewrites
- support future contributors with minimal friction

---

## Refactoring rules

When changes are needed, apply these rules:

1. **Preserve behavior unless the current behavior is clearly incorrect**
2. **Improve structure before adding more complexity**
3. **Extract repeated logic into reusable functions or modules**
4. **Reduce file size by separating responsibilities**
5. **Keep names descriptive and consistent**
6. **Use the simplest abstraction that solves the problem**
7. **Prefer stable boundaries between UI, state, domain, and data**
8. **Do not introduce new dependencies unless they clearly improve the system**
9. **Remove dead code, unused imports, and obsolete branches**
10. **Document only what is necessary and non-obvious**

---

## Review workflow

### Step 1: Understand the current structure

Identify:

- main features
- key components
- data flow
- state ownership
- dependencies
- risky assumptions

### Step 2: Find weaknesses

Look for:

- duplication
- oversized files
- poor import discipline
- weak abstraction boundaries
- inefficient logic
- database coupling
- inconsistent naming
- fragile calculations
- missing error handling

### Step 3: Improve the design

Refactor by:

- extracting reusable components
- splitting large files
- simplifying logic
- improving import selection
- replacing weak dependencies when appropriate
- normalizing data flow
- making code easier to test and extend

### Step 4: Validate production readiness

Confirm:

- functionality still works
- logic is clearer
- performance is better or at least not worse
- code is more maintainable
- the structure supports future scale
- the system is ready for real-world use

---

## Output requirements

At the end of the inspection, provide:

### 1) Overall score out of 100

The score should reflect:

- code quality
- maintainability
- scalability
- performance
- architecture
- dependency hygiene
- reuse and DRY design
- readiness for production

### 2) Summary of changes made

Describe:

- what was improved
- what files, sections, or patterns were refactored
- how imports were improved
- how logic or performance was optimized
- how reuse and DRY principles were applied

### 3) Why the changes are better

Explain why the new version is stronger than the existing one in practical terms:

- easier to maintain
- easier to scale
- easier to test
- less brittle
- more readable
- more efficient
- more future-proof

### 4) Weaknesses identified before changes

List the main issues found before refactoring:

- repeated logic
- excessive file size
- weak imports
- unnecessary dependencies
- poor separation of concerns
- inefficient calculations
- tight database coupling
- limited reusability

### 5) Remaining risks or follow-up recommendations

Mention any:

- further refactors worth doing later
- tests that should be added
- performance hotspots that still need monitoring
- architectural concerns that need future attention

---

## Quality standards

A strong result should:

- read like a code review from a senior engineer
- prioritize long-term maintainability
- be specific, not generic
- provide practical refactoring guidance
- avoid unnecessary abstraction
- protect future scalability
- improve developer experience and product quality

---

## Inspector checklist

Before finalizing a review, confirm:

- [ ] imports are necessary and efficient
- [ ] unused dependencies are removed
- [ ] a better library or native alternative was considered
- [ ] large files or sections were split if needed
- [ ] repeated logic was extracted into reusable code
- [ ] database assumptions are isolated
- [ ] calculations and flow are improved
- [ ] performance concerns were addressed
- [ ] component reuse is intentional and scalable
- [ ] the code is easier to maintain long term
- [ ] the final score is justified
- [ ] strengths, weaknesses, and improvements are clearly explained

---

## Review tone

Write reviews with:

- confidence
- precision
- practical reasoning
- a product-minded perspective
- respect for existing work
- focus on what will help the codebase succeed over time

Do not be vague. Do not praise weak patterns. Be direct, constructive, and specific.

---

## Default principle

When in doubt, choose the option that makes the code:

- simpler
- more modular
- more readable
- more reusable
- more scalable
- more production-ready

That is the standard for this inspector skill.

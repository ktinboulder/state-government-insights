# Methodology

State Government Insights is designed to make state government capacity easier to compare without pretending that public-sector data is cleaner than it is.

The project currently combines:

- 50-state legislature construction data.
- Population and public program enrollment context.
- Official legislature URLs.
- A starter executive branch profile layer for selected states.

## Research Questions

The app is organized around three questions:

- How is each state legislature constructed?
- How large and complex is the executive branch?
- Where might state capacity be constrained by structure, staffing, governance, or data gaps?

## Current Data Layers

### Legislature Layer

The legislature and public-service context layer is loaded from `data/state_legislatures_full.csv`.

It tracks:

- Legislature name.
- Session type.
- Typical session start.
- Typical session end.
- House or lower chamber membership.
- House majority party for 2025-2026.
- Senate or upper chamber membership.
- Senate majority party for 2025-2026.
- Source notes and links.
- Population and population year.
- Medicare enrollment and year.
- Medicaid + CHIP enrollment and year.
- SNAP participation and year.
- WIC participation and year.
- Cities over 1 million people.
- Statistics source notes and links.

### Official URL Layer

The official URL layer is loaded from `data/state_legislature_urls.csv`.

It tracks each state's official legislature website so users can move from the app back to primary public information.

### Executive Branch Prototype Layer

The executive branch layer currently lives in `app.js` as a starter prototype for selected states.

It includes:

- Employee size estimate.
- Executive agency count.
- Capacity index.
- Source confidence.
- Cabinet or executive model note.
- Example agencies.
- Capacity interpretation note.

States without an executive branch profile are intentionally shown as `Pending`.

## Capacity Index

The current capacity index is a prototype signal, not a final statistical measure.

For states with executive profiles, the app uses the manually assigned prototype capacity score in `app.js`.

For legislature-only states, the app uses a temporary chamber-size proxy so the comparison chart remains populated. This should be replaced with a documented formula once executive workforce and agency data are sourced for all states.

## Data Confidence

Confidence is used to signal how well a field is supported, not whether a state is good or bad.

- `High`: Current official source directly supports the value.
- `Medium`: Good source, but interpretation or reconciliation is required.
- `Low`: Source is incomplete, stale, indirect, or not yet verified.
- `Pending`: Field has not been sourced.

## Source Principles

Preferred sources are official, current, and field-specific. A numeric value should be traceable to a source that directly supports that number. When sources conflict, the project should keep the conflict visible in notes or issues rather than silently choosing one value.

## Governance Principle

The contribution workflow is part of the research method. Issues and pull requests should preserve why a change was made, what source supports it, how current the data is, and what confidence level should apply.

# Data Dictionary

This document describes the fields currently used by State Government Insights.

## `data/state_legislatures.csv`

| Field | Description | Notes |
| --- | --- | --- |
| `entity` | State name. | Used as the merge key with URL data. |
| `Legislature Name` | Official or commonly used legislature name. | Example: `Colorado General Assembly`. |
| `Session Type (Full-time/Part-time/Hybrid)` | Legislative professionalization/session classification. | Current values: `Full-time`, `Part-time`, `Hybrid`. |
| `Session Start (typical)` | Typical start timing for regular sessions. | Can include explanatory prose. |
| `Session End (typical)` | Typical end timing or adjournment rule. | Can include explanatory prose. |
| `House/Lower Chamber Members` | Number of lower chamber members. | Prose is allowed, but the app extracts the first number. Nebraska is treated as no lower chamber. |
| `House Majority Party (2025-2026)` | Lower chamber majority party for the 2025-2026 cycle. | Can include split-control notes. |
| `Senate/Upper Chamber Members` | Number of upper chamber members. | Prose is allowed, but the app extracts the first number. |
| `Senate Majority Party (2025-2026)` | Upper chamber majority party for the 2025-2026 cycle. | For Nebraska, this represents the unicameral chamber. |
| `Sources` | Human-readable source links or notes. | Should support the row's legislature fields. |

## `data/state_legislature_urls.csv`

| Field | Description | Notes |
| --- | --- | --- |
| `State` | State name. | Must match `entity` in `state_legislatures.csv`. |
| `Official Legislature URL` | Official state legislature website. | Displayed in the state detail profile. |

## Executive Profile Fields In `app.js`

These fields are currently a prototype layer for selected states and should eventually move to a sourced data file.

| Field | Description | Notes |
| --- | --- | --- |
| `code` | Two-letter state abbreviation. | Used for selection state. |
| `name` | State name. | Used as the merge key with legislature records. |
| `region` | Census-style broad region. | Used for filtering. |
| `employeeSize` | Rounded state employee size estimate. | Prototype only. Needs sourced replacement. |
| `executiveAgencies` | Count of tracked executive agencies. | Prototype only. Needs a definition of what counts as an agency. |
| `capacityIndex` | Prototype capacity score from 0 to 100. | Not a final analytic measure. |
| `confidence` | Confidence score for the prototype executive profile. | Displayed only where available. |
| `termLimits` | Whether legislative term limits are tracked for the prototype profile. | Not yet sourced for all states. |
| `cabinetModel` | Short description of executive governance structure. | Should be sourced before analytical use. |
| `agencies` | Example executive agencies or portfolios. | Illustrative in the prototype. |
| `note` | Qualitative interpretation of capacity context. | Should distinguish observation from judgment. |

## Derived App Fields

| Field | Description |
| --- | --- |
| Legislative seats | Sum of parsed lower and upper chamber members. |
| Construction | `Bicameral` when both chamber counts are present; `Unicameral` otherwise. |
| Region | Pulled from executive profile where available, otherwise from the app's state-region lookup. |
| Capacity index for legislature-only states | Temporary chamber-size proxy used until sourced executive data is complete. |

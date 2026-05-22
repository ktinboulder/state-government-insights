# Data Dictionary

This document describes the fields currently used by State Government Insights.

## `data/state_legislatures_full.csv`

| Field | Description | Notes |
| --- | --- | --- |
| `State` | State name. | Used as the merge key with URL data. |
| `Legislature Name` | Official or commonly used legislature name. | Example: `Colorado General Assembly`. |
| `Session Type (Full-time/Part-time/Hybrid)` | Legislative professionalization/session classification. | Current values: `Full-time`, `Part-time`, `Hybrid`. |
| `Session Start (typical)` | Typical start timing for regular sessions. | Can include explanatory prose. |
| `Session End (typical)` | Typical end timing or adjournment rule. | Can include explanatory prose. |
| `House/Lower Chamber Members` | Number of lower chamber members. | Prose is allowed, but the app extracts the first number. Nebraska is treated as no lower chamber. |
| `House Majority Party (2025-2026)` | Lower chamber majority party for the 2025-2026 cycle. | Can include split-control notes. |
| `Senate/Upper Chamber Members` | Number of upper chamber members. | Prose is allowed, but the app extracts the first number. |
| `Senate Majority Party (2025-2026)` | Upper chamber majority party for the 2025-2026 cycle. | For Nebraska, this represents the unicameral chamber. |
| `Total Population` | State population estimate. | Parsed as a number by removing commas. |
| `Population Year` | Year for the population estimate. | Current file uses 2024. |
| `Total Medicare Enrollees` | Medicare enrollment count. | Parsed as a number by removing commas. |
| `Medicare Year` | Year for Medicare enrollment. | Current file uses 2024. |
| `Total Medicaid + CHIP Enrollees` | Medicaid and CHIP enrollment count. | Parsed as a number by removing commas. |
| `Medicaid Year` | Period for Medicaid and CHIP enrollment. | Current file uses January 2026. |
| `Total SNAP Participants` | SNAP participant count. | Parsed as a number by removing commas. |
| `SNAP Year` | Period for SNAP participation. | Current file uses February 2026 initial data. |
| `Total WIC Participants` | WIC participant count. | Parsed as a number by removing commas. |
| `WIC Year` | Period for WIC participation. | Current file uses February 2026 initial data. |
| `Cities Over 1 Million` | Count of cities over 1 million people. | Parsed as a number. |
| `Cities Over 1 Million (names)` | Names of cities over 1 million people. | Uses `None` when no city qualifies. |
| `Legislature Sources` | Human-readable source links or notes for legislature fields. | Should support the row's legislature fields. |
| `Statistics Sources` | Human-readable source links or notes for population and program fields. | Should support the public-service context fields. |

## `data/state_legislature_urls.csv`

| Field | Description | Notes |
| --- | --- | --- |
| `State` | State name. | Must match `State` in `state_legislatures_full.csv`. |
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
| Program enrollment share | Medicare, Medicaid + CHIP, SNAP, and WIC counts divided by total population and rounded to the nearest whole percent. |

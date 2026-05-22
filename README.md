# State Government Insights

A public research prototype for comparing state government capacity signals across executive branch structure, employee size, agency portfolios, and legislature construction.

This repository is intentionally small and inspectable. It is meant to show a research product direction, not to pretend that a first-pass dataset is complete.

## What the app does

- Loads 50-state legislature construction and public-service context data from `data/state_legislatures_full.csv`.
- Loads official legislature URLs from `data/state_legislature_urls.csv`.
- Searches states by name, region, legislature, agency, party control, session timing, or capacity note.
- Filters by region, bicameral legislature, and full-time legislature.
- Compares states with a capacity index. Executive-profile states use the prototype capacity score; legislature-only states use a temporary chamber-size proxy until the workforce layer is expanded.
- Opens a state profile with executive branch, legislature construction, population, program enrollment, and large-city context.
- Makes data quality visible through a source confidence signal.

## Data status

The main state data lives in `data/state_legislatures_full.csv` and includes legislature name, session type, typical session timing, chamber sizes, 2025-2026 chamber majority parties, population, Medicare enrollment, Medicaid + CHIP enrollment, SNAP participation, WIC participation, cities over 1 million, and source links.

Official legislature websites live in `data/state_legislature_urls.csv` and are shown in each state detail profile.

The executive branch layer is still a starter prototype dataset embedded in `app.js`. Employee sizes are rounded estimates and should be replaced by a reproducible data ingest before analytical use. States without an executive profile are intentionally shown as `Pending` rather than filled with invented values.

Recommended next sources:

- U.S. Census Bureau Annual Survey of Public Employment and Payroll.
- State budget books and workforce reports.
- State legislative manuals and official chamber rosters.
- National Conference of State Legislatures professionalization and session resources.
- State organization charts and governor cabinet pages.

## Local use

Serve the folder with any static file server so the app can load the CSV.

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Repository direction

Useful next iterations:

- Move normalized state records into `data/states.json` after the executive branch layer is sourced.
- Add a reproducible `scripts/ingest_census_employment.py`.
- Track field-level provenance for every numeric measure.
- Add state-by-state source links and last-reviewed dates.
- Add a methodology page that explains the capacity index formula.

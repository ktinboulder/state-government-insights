# Contributing

State Government Insights is a civic research project. Contributions should improve the public record, make assumptions easier to inspect, or help researchers compare state government capacity more responsibly.

## What Good Contributions Do

- Cite official or high-quality sources.
- Separate facts, estimates, and interpretation.
- Preserve uncertainty instead of hiding it.
- Explain why a change matters for state government capacity.
- Avoid partisan framing, advocacy claims, or unsupported rankings.

## Contribution Types

Use the issue templates for:

- Adding or correcting a source.
- Suggesting a state profile update.
- Suggesting a capacity opportunity.
- Reporting a data quality issue.

Pull requests should include the source evidence, affected states, data freshness, confidence level, and civic relevance.

## Source Standards

Prefer primary sources:

- Official state legislature websites.
- State budget books.
- State workforce or personnel reports.
- State organization charts.
- Official agency directories.
- U.S. Census Bureau public employment data.
- National Conference of State Legislatures references.

Secondary sources can help orient research, but they should not be the only support for a contested or numeric claim.

## Confidence Levels

Use a confidence level when proposing data changes:

- `High`: Official source, current, directly supports the field.
- `Medium`: Reputable source or official source that requires interpretation.
- `Low`: Incomplete, stale, indirect, or needs follow-up verification.

## Local Review

This is a static app. To review changes locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

Before opening a pull request, check that:

- The app loads without console errors.
- State counts and summary metrics still make sense.
- New or changed sources are visible in the data files.
- Methodology or data dictionary changes match the data model.

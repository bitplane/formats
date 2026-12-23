---
id: icer-nasa
name: "ICER (NASA)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["icr"]
mime_types: []
platforms: []
developers: ["NASA"]
first_released: "~2003"
date_basis: "estimate, with a sourced limit of <=2003"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "samples"]
---

# ICER (NASA)

ICER is the picture packing used by the Mars rovers of NASA. It can be exact or lossy, and still gives a rough picture if only a part of the data arrives.

## How to recognise it

No signature was found.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| [icer_compression](https://github.com/TheRealOrange/icer_compression) (C) | open library that decodes and encodes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The ICER progressive wavelet image compressor](https://ipnpr.jpl.nasa.gov/progress_report/42-155/155J.pdf): NASA paper of 2003
- [Wikipedia](https://en.wikipedia.org/wiki/ICER_(file_format))

## Samples

None recorded yet.

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

The picture is changed into waves of different sizes (a wavelet method) and cut into parts that can be read alone. The most important data comes first (Wikipedia).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://ipnpr.jpl.nasa.gov/progress_report/42-155/155J.pdf>
- <https://github.com/TheRealOrange/icer_compression>
- [Wikipedia: ICER (file format)](https://en.wikipedia.org/wiki/ICER_%28file_format%29)

---
id: arriraw
name: "ARRIRAW"
also_known_as: []
kinds: ["camera raw"]
extensions: ["ari"]
mime_types: []
platforms: []
developers: []
first_released: "~2005"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification", "samples"]
---

# ARRIRAW

No description yet.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| rawloader (Rust) | decodes the picture: its source unpacks the 12-bit data using the size and offset in the header; it opens only camera models on its own list |
| dcraw | partial: any .ari file that starts "ARRI", but it assumes the data begin at byte 4096 and has no code for the HDE packing; no camera list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/Arriflex_D-20>
- Notes: SMPTE RDD 30 (single files); RDD 54 and 55 (inside MXF), both public; none found for HDE

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- open only for the older single-frame .ari files
- ALEXA 35 and later write ARRIRAW inside MXF, and the packed kind (HDE, .arx) and those need ARRI's own software

## Sources

- Date: <https://en.wikipedia.org/wiki/Arriflex_D-20>
- <https://github.com/pedrocr/rawloader/blob/master/src/decoders/ari.rs>
- <https://raw.githubusercontent.com/ncruces/dcraw/master/dcraw.c>
- <https://pub.smpte.org/doc/rdd30/>
- <https://arri.com/en/learn-help/learn-help-camera-system/frequently-asked-questions/arriraw-faq>

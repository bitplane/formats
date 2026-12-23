---
id: quickstart-icon
name: "Quickstart icon"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["icn"]
mime_types: []
platforms: ["DOS"]
developers: ["Michael Trautmann"]
first_released: "<=1994"
date_basis: "sourced; the year of Quickstart 2.00"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["quickstartIcon"]
opened_by: "open tool"
status: researched
needs: ["documentation"]
---

# Quickstart icon

Icons for Quickstart, a German menu program for DOS by Michael Trautmann, from which other programs could be started. They have 16 colours.

## How to recognise it

No signature is known. In the files that were looked at, the first four bytes are `38 00 1F 00` or `37 00 1F 00`. The extension is `.icn`.

Names other tools give it: `Quickstart Icon`.

## Versions and variants

Only one is known. The program had versions 2.00 (1994) and 4.0.

## What opens it

| Program | What it does |
|---|---|
| quickstartIcon2Farbfeld (C) | decodes the picture; dexvert uses it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

- [Reading the icons of "Quickstart"](https://www.uninformativ.de/blog/postings/2024-08-27/0/POSTING-en.html), 2024: how the format was worked out, with source code

## Samples

- [dexvert samples: quickstartIcon](https://sembiance.com/fileFormatSamples/image/quickstartIcon/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From that article:

- 4 bytes of header. If the first is `38` the icon is 44 pixels wide, and if it is `37` it is 43. The height is 32
- 32 rows. Each has four planes of 6 bytes, and the last 4 bits of a plane are not used
- 2 bytes that may be a check sum

The colours are the usual 16 of VGA. The first plane has the highest bit of the colour.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.uninformativ.de/blog/postings/2024-08-27/0/POSTING-en.html>

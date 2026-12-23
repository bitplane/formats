---
id: windows-fax-cover-page
name: "Windows Fax cover page (CPE)"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["cpe"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "1995"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["windowsFAXCover"]
opened_by: "AI-written decoder only"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# Windows Fax cover page (CPE)

No description yet.

## How to recognise it

Names other tools give it: `Windows FAX cover`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| vibe2png (AI-written decoder in dexvert) | decodes the picture: versions 003, 004 and 005 (.cov, which holds an EMF); no accuracy figure and no word on how the layout was found |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>

## Samples

- [dexvert samples: windowsFAXCover](https://sembiance.com/fileFormatSamples/image/windowsFAXCover/)

## Original software

- Fax Cover Page Editor; Windows; part of Windows
- Where: made by Microsoft's Fax Cover Page Editor, part of Windows
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Other work: PNGCrushCS issue 973

## Sources

- Date: <https://en.wikipedia.org/wiki/Windows_95>
- [dexvert: `bin/vibe2png/windowsFAXCover/windowsFAXCover.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/windowsFAXCover/windowsFAXCover.txt)
- <https://fileinfo.com/extension/cov>

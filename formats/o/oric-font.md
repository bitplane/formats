---
id: oric-font
name: "Oric font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["chs"]
mime_types: []
platforms: ["Oric"]
developers: []
first_released: "~1983"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples", "documentation"]
---

# Oric font

A set of letters for the Oric, a home computer from 1983. The letters are black and white, and 8 rows high.

## How to recognise it

There is no signature of its own. The data is 768 or 769 bytes long, after a tape header if there is one. The tape header begins with `16 16 16 24`. The extension is `.chs`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the font as a picture of 256×24 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Oric HIRES screen](../o/oric-hires-screen.md): pictures for the same computer, with the same tape header

## Technical specification

From RECOIL's source. There are 96 letters of 8 bytes. A byte is one row of a letter.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 5735](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5735)
- <https://en.wikipedia.org/wiki/Oric_(computer)>

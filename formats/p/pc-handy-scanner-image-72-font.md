---
id: pc-handy-scanner-image-72-font
name: "PC Handy Scanner / Image 72 font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "~1987"
date_basis: "estimate: without a source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples", "original software"]
---

# PC Handy Scanner / Image 72 font

A bitmap font of 256 characters, all 8 pixels wide. RECOIL's code calls it an "Image 72" font; the painting program iMAGE 72, named below, is probably meant.

## How to recognise it

Begins `00 08`, followed by the height of a character. The file length must be 3 plus 256 times the height.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads 8-pixel-wide fonts and shows them as a character sheet; its author notes wider fonts as still to do; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://recoil.sourceforge.net/formats.html>

## Samples

None recorded yet.

## Original software

- [iMAGE 72](https://archive.org/details/image-72_202506), DOS, files of 1988 to 1990: a painting program of that name. Whether it is the one RECOIL means is not certain: its archive `IMAGE72.zip` has no file with the ending `.FNT`, only `FONT.15`, without the three bytes at the start

## Related formats

None recorded yet.

## Technical specification

Three header bytes: 0, 8 (the width) and the character height. Then 256 characters one after another, one byte per row. Not compressed. From [RECOIL's `recoil.fu`, line 20664](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20664).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 20664](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20664)

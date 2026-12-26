---
id: atari-st-highres-medium
name: "Atari ST Highres Medium"
also_known_as: ["HRM"]
kinds: ["raster"]
extensions: ["hrm"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Paradox"]
first_released: "?1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hrm"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Atari ST Highres Medium

Pictures from a single demo for the Atari STE, HighResMode by the group Paradox. Two pictures are shown in turn, to get 640 × 400 pixels with 35 colours on each line.

## How to recognise it

There is no signature. The unpacked file has 92,000 bytes. In the demo the files are packed with the Ice packer.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: two medium screens with 35 colours a line, blended |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Atari Forum Wiki: HighresMedium](https://temlib.org/AtariForumWiki/index.php/HighresMedium_file_format)

## Samples

- [dexvert samples: hrm](https://sembiance.com/fileFormatSamples/image/hrm/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From the Atari Forum Wiki. The first 64,000 bytes are the picture, 160 bytes for each of 400 lines, as in the screen memory of the medium resolution. The next 28,000 bytes are colours, 70 bytes per line. Which of the 35 colours a pixel uses depends on its position on the line; for the pixel at x with the value p, add 80, 72, 40 or 32 to x (for p = 0, 1, 2, 3), divide by 80 and round down, multiply by 4, add p and take away 1. That is the number of the colour in the line's list. Even lines belong to one picture and odd lines to the other.

The wiki gives 96,000 bytes as the total, but its own numbers add up to 92,000, which is also what RECOIL expects.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 14383](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14383)
- [Atari Forum Wiki: HighresMedium](https://temlib.org/AtariForumWiki/index.php/HighresMedium_file_format)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeHrm`

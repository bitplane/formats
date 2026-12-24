---
id: plan-9-font
name: "Plan 9 font and subfont"
also_known_as: ["subfont"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["font"]
mime_types: []
platforms: ["Plan 9"]
developers: ["Bell Labs"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Plan 9 font and subfont

Dot fonts of Plan 9, an operating system by Bell Labs. A font is a short text that lists many small files, the subfonts. Each has the letters for one part of Unicode in a single picture.

## How to recognise it

The font is plain text that begins with two numbers. A subfont begins like a picture of Plan 9, either packed (`compressed`) or not.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Plan 9 | the system's own programs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Plan 9 manual: font(6)](https://9p.io/magic/man2html/6/font), and [cachechars(2)](https://9p.io/magic/man2html/2/cachechars) on the meaning of the entries

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Plan 9 Image](../p/plan-9-image.md): the picture in a subfont

## Technical specification

From the manual.

**Font.** Plain text. First the height of a line and the rows above the baseline. Then for each subfont: first character, last character, perhaps the place of the first one in the subfont, and the name of the file. Numbers can be decimal, octal or hex, as in C.

**Subfont.** Three parts:

1. a picture in the common format of Plan 9, with all characters side by side
2. three numbers as text, each in 11 characters and a space: number of characters n, height, rows above the baseline
3. n + 1 entries of 6 bytes

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | column in the picture where the character begins, low byte first |
| 2 | 1 | first row that is not empty |
| 3 | 1 | row after the last one that is not empty |
| 4 | 1 | how far to move the picture to the right of the pen; can be negative |
| 5 | 1 | how far to move on |

The last entry only tells where the last character ends.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Plan 9 manual: font(6)](https://9p.io/magic/man2html/6/font)
- [cachechars(2)](https://9p.io/magic/man2html/2/cachechars)

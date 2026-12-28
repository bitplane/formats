---
id: fontlab-vfb
name: "FontLab VFB"
also_known_as: ["Vector Format B"]
kinds: ["vector"]
extensions: ["vfb"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "macOS"]
developers: ["FontLab", "Yuri Yarmola"]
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
needs: ["date", "samples", "original software"]
---

# FontLab VFB

Work file of FontLab, a program to design fonts. It has the outlines with guide lines, hints, layers and names that a finished font no longer needs. FontLab Studio 5 was the last to use it as its own; from FontLab VI on the program has other files.

## How to recognise it

`1A 57 4C 46`, that is a byte and `WLF`, and then often `10`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| FontLab (Windows, Mac) | makes them |
| [vfbLib](https://github.com/LucasFonts/vfbLib/blob/1074db1725d90f83e090d15b1ac7c37d1a96daf8/README.md) (Python) | reads them and turns them into UFO |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [vfbLib: The VFB file format](https://github.com/LucasFonts/vfbLib/blob/1074db1725d90f83e090d15b1ac7c37d1a96daf8/FILEFORMAT.md), by Jens Kutílek, worked out from files and later compared with FontLab's code

## Samples

None recorded yet.

## Original software

- [vfbLib](https://github.com/LucasFonts/vfbLib/blob/1074db1725d90f83e090d15b1ac7c37d1a96daf8/README.md), with the command `vfb3ufo`

## Related formats

- [Unified Font Object (UFO)](../u/unified-font-object.md): what vfbLib turns it into

## Technical specification

From that paper. Numbers have the low byte first.

**Header**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `1A` and `WLF` |
| 4 | 1 | version of the program, `31` hex |
| 5 | 1 | version of the file, `30` hex |
| 6 | 2 | 3 and 0 |
| 8 | 4 | place of the data, 44 |
| 12 | 32 | 0 |

**Data.** One entry after another: a number for its kind, 2 bytes, its length, 2 bytes, and its content. The length can be 0. Some entries only mark the start of a part, and one with a number 256 higher marks its end.

| Kind | Meaning |
|---|---|
| 1, 2 | start and end of the file |
| 4, 5 | start and end of the font |
| 257 | start of the information on the font |
| 262 | start of the names |
| 271, 272 | start of data for fonts with several masters, and of their kerning |
| 1026 | name of the font |
| 1503 | number of masters |
| 2001 | a glyph with its outline |
| 2007 | a picture behind it |

**Numbers inside entries** are often packed as in a Type 1 font. A byte from 32 to 246 is that number less 139. 247 to 250 means (byte − 247) × 256 + next byte + 108. 251 to 254 means −(byte − 251) × 256 − next byte − 108. After 255 come four bytes, the high one first.

## Open questions and notes

- The paper has more on the other entries.

## Sources

- Date: no source
- Developer: [Wikipedia: FontLab](https://en.wikipedia.org/wiki/FontLab)
- [vfbLib: The VFB file format](https://github.com/LucasFonts/vfbLib/blob/1074db1725d90f83e090d15b1ac7c37d1a96daf8/FILEFORMAT.md)

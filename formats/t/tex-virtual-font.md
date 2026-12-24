---
id: tex-virtual-font
name: "TeX virtual font (VF)"
also_known_as: ["VF"]
kinds: ["document, catalogue or container"]
extensions: ["vf"]
mime_types: []
platforms: []
developers: ["Donald Knuth"]
first_released: "<=1989"
date_basis: "sourced limit: the first version of the program that defines it"
registry_ids:
  just_solve: "Virtual font"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# TeX virtual font (VF)

A font for TeX that has no shapes of its own. For each character it tells which characters of other fonts to print, and where. With it, a font by any maker can appear in the order that TeX expects, or accents can be put together.

## How to recognise it

`F7 CA`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [VFtoVP](https://mirrors.ctan.org/systems/knuth/dist/etc/vftovp.web) | turns it into text, together with the TFM file; it is a part of TeX systems |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VFtoVP](https://mirrors.ctan.org/systems/knuth/dist/etc/vftovp.web), a program by Donald Knuth that is also the definition of the format

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TeX font metric (TFM)](../t/tex-font-metric.md): a virtual font always has one
- [PK bitmap font (TeX)](../p/pk-bitmap-font.md): the format whose conventions it borrows

## Technical specification

From VFtoVP. The high byte comes first.

**Start**

| Size | Meaning |
|---|---|
| 1 | 247 |
| 1 | 202 |
| 1 | length of a comment |
| | comment |
| 4 | checksum, as in the TFM file |
| 4 | design size in points × 2^20 |

**Fonts that are used.** Each begins with a byte from 243 to 246. It tells if the font's number has 1, 2, 3 or 4 bytes. Then follow the number, a checksum, the scale (2^20 is the size of the virtual font), the design size, 4 bytes each, two bytes with the lengths of folder and name, and both texts.

**Characters.** The short form begins with the length of its commands, 0 to 241, then the character code, 1 byte, and its width as in the TFM file, 3 bytes. The long form begins with 242, and then has the length, the code and the width with 4 bytes each. The commands come last. They are those of TeX's output format DVI: put a character, move, draw a black box, choose a font.

**End.** Bytes with the value 248.

## Open questions and notes

None recorded yet.

## Sources

- [VFtoVP](https://mirrors.ctan.org/systems/knuth/dist/etc/vftovp.web)

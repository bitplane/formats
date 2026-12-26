---
id: cavewars-animation
name: "Cavewars animation and dialog"
also_known_as: ["FIN", "FDG"]
kinds: ["game graphics, sprite or bitmap font", "animation"]
extensions: ["fin", "fdg"]
mime_types: []
platforms: ["DOS"]
developers: ["Broken Arrow Entertainment"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["reverse engineering"]
---

# Cavewars animation and dialog

Moving pictures (`.fin`) and dialog boxes (`.fdg`) of Cavewars, a strategy game for DOS.

## How to recognise it

A `.fin` file starts with the text `lastcom`. An `.fdg` file starts with `dialog` and has `lastcom` at offset 61.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Cavewars (DOS, closed) | the game itself |

## Documentation

No description was found.

- [TrID's definition of `.fdg`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fdg-cw.trid.xml), from 33 files

## Samples

In the demo below: 58 `.fin` files in the folder `ANIM`, and 33 `.fdg` files.

## Original software

- [Demo of Cavewars](https://archive.org/details/Cavewars_1020) (1996) at the Internet Archive

Its data files were opened for this page. The game was not run.

## Related formats

- [Cavewars sprite](../c/cavewars-sprite.md): pictures of the same game. They start in the same way, but are packed differently

## Technical specification

Worked out from one file of each kind, `ARIFLE.FIN` and `CANCEL.FDG`. How the pixels are packed isn't known yet. Numbers have four bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 7 | `lastcom` |
| 7 | 768 | palette, 256 colours of red, green and blue |
| 775 | 4 | number of pictures |

Then a table with six numbers for each picture: x, y, width, height, offset of its pixels and their size. The pixels of the pictures follow each other without a gap, up to the end of the file.

An `.fdg` file has 61 bytes before this: `dialog` and 55 bytes that aren't known. The offsets in its table are counted from the word `lastcom`.

## Open questions and notes

- How the pixels are packed. The codes of [Cavewars sprite](../c/cavewars-sprite.md) don't fit
- The demo also has eight files with the ending `.anm`. They weren't looked at

## Sources

- Date: [Demo of Cavewars](https://archive.org/details/Cavewars_1020)
- [Demo of Cavewars](https://archive.org/details/Cavewars_1020), for the files
- [TrID's definition of `.fdg`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fdg-cw.trid.xml)

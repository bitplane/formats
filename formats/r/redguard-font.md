---
id: redguard-font
name: "Redguard font (FNT)"
also_known_as: ["XCar font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Bethesda Softworks"]
first_released: "<=1997"
date_basis: "sourced limit: the year of XCar"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Redguard font (FNT)

The fonts of The Elder Scrolls Adventures: Redguard (1998). Each letter is a small picture with 256 colours, and the file brings its own palette. The older game XCar: Experimental Racing (1997), also by Bethesda, has fonts of the same kind.

## How to recognise it

The file starts with the letters `FNHD`. The palette chunk `BPAL` or `FPAL` follows at 64. TrID found the same marks in three fonts of XCar.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [redguard-preservation](https://github.com/michidk/redguard-preservation) | converts the fonts and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Redguard Preservation, [FNT bitmap font](https://github.com/michidk/redguard-preservation/blob/b1c4320a71a8ce021d78312de93f1445d7a2d9ac/docs/formats/FNT.md)

## Samples

None recorded yet.

## Original software

- [XCar: Experimental Racing](https://archive.org/details/XCAR_Bethesda_1997) (1997) for DOS. The disc was not opened for this page.

## Related formats

- [Bethesda BSI texture](../b/bethesda-bsi-texture.md): the textures of the same game, made of similar chunks
- [GXA](../g/gxa-bethesda-softworks.md): pictures of both games, built of the same kind of chunks

## Technical specification

The file is a row of chunks. A chunk has a name of 4 letters and the size of its content in 4 bytes, **high byte first**. The numbers inside have the low byte first. The chunks are `FNHD`, the palette `BPAL` (in one file `FPAL`), `FBMP`, sometimes `RDAT`, and at last `END ` without a size.

**FNHD**, 56 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 32 | text about the font or the tool |
| 32 | 2 | unknown |
| 34 | 2 | 1 if there is an `RDAT` |
| 36 | 6 | 0 |
| 42 | 2 | largest width |
| 44 | 2 | height of a line |
| 46 | 2 | first character, always 32 |
| 48 | 2 | number of characters |
| 50 | 4 | 0 |
| 54 | 2 | 1 if there is a palette |

**BPAL** or **FPAL:** 256 colours of red, green and blue, 1 byte each, from 0 to 63.

**FBMP:** the characters in order, each with a header of 10 bytes, then width × height bytes, row by row:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 0 if the character isn't used |
| 2 | 2 | x offset, with sign |
| 4 | 2 | y offset, with sign |
| 6 | 2 | width |
| 8 | 2 | height |

**RDAT**, 173 bytes, holds the name of the source file or tool and numbers that aren't fully explained. The game doesn't read it.

## Open questions and notes

- This page rests on one description, whose project says that it was made with the help of an AI. The Elder Scrolls wiki (UESP) also describes the format (not checked: the site refuses automated readers).

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Elder_Scrolls_Adventures:_Redguard>
- [`fnt.rs`](https://github.com/michidk/redguard-preservation/blob/b1c4320a71a8ce021d78312de93f1445d7a2d9ac/src/import/fnt.rs)
- [FNT bitmap font](https://github.com/michidk/redguard-preservation/blob/b1c4320a71a8ce021d78312de93f1445d7a2d9ac/docs/formats/FNT.md)
- [TrID: XCar Font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fnt-xcar.trid.xml)

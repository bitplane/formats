---
id: bfli
name: "BFLI"
also_known_as: ["Big FLI"]
kinds: ["raster"]
extensions: ["bfli"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Pasi Ojala"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: perhaps 1995"
registry_ids:
  just_solve: "BFLI"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bfli"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# BFLI

BFLI (Big Flexible Line Interpretation, or Big FLI) is a raster image file format for the Commodore 64.

A BFLI image is too large to display at full size on a C64, and must be scrolled vertically.

See also [Flexible Line Interpretation](../f/flexible-line-interpretation.md).

## How to recognise it

The file has exactly 33,795 bytes and starts `FF 3B 62`, the last of which is the letter `b`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 33,795 bytes, 400 lines |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)

## Documentation

- [BFLI - New graphics modes 2](http://www.antimon.org/dl/c64/code/bfli.txt) by Pasi Ojala, with program code and the layout
- [C64Gfx.lha](http://www.zimmers.net/anonftp/pub/cbm/crossplatform/graphics/Amiga/C64Gfx.lha) → man/bfli.doc

## Samples

- [dexvert samples: bfli](https://sembiance.com/fileFormatSamples/image/bfli/)

## Original software

None found. In December 2026 archive.org was searched for BFLI, and Aminet and the [graphics folder](http://www.zimmers.net/anonftp/pub/cbm/c64/graphics/index.html) at zimmers.net were looked through, without finding a program that writes it.

## Related formats

- [FLI](../f/flexible-line-interpretation.md): the method it is built on, with half the height

## Technical specification

From RECOIL's source. The picture has 400 lines, twice the height of the screen. After the three bytes at the start come 1,024 bytes of colours for the whole screen, eight tables of 1,024 bytes with two colours for each line of a square, and 8,192 bytes of pixels. The second half follows with its own tables and pixels and uses the same first 1,024 bytes. Each pixel has 2 bits and is twice as wide as high. The parts begin at 3 (colours), 1,027 (tables), 9,219 (pixels), 17,411 (second tables) and 25,603 (second pixels).

Count the squares of 4 × 8 pixels from 0, 40 in a row and 50 rows. Square n has its values at place n mod 1,024 of a table, and its pixels at 8 times that place. So the first 24 squares of row 25 still use the last places, but of the second half. The line within the square, 0 to 7, says which of the eight tables to use. Value 1 takes the high 4 bits of the table, 2 the low 4 bits, 3 the first 1,024 bytes, and 0 is black. RECOIL leaves out the first three squares of every row, which the computer can't show properly.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BFLI), CC0
- [recoil: `recoil.fu` line 11321](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11321)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 64
- [BFLI - New graphics modes 2](http://www.antimon.org/dl/c64/code/bfli.txt)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeBfli`

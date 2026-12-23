---
id: bfli
name: "BFLI"
also_known_as: ["Big FLI"]
kinds: ["raster"]
extensions: ["bfli"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Pasi Ojala"]
first_released: "?1995"
date_basis: "unsourced estimate"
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

None recorded yet.

## Related formats

- [FLI](../f/flexible-line-interpretation.md): the method it is built on, with half the height

## Technical specification

From RECOIL's source. The picture has 400 lines, twice the height of the screen. After the three bytes at the start come 1,024 bytes of colours for the whole screen, eight tables of 1,024 bytes with two colours for each line of a square, and 8,192 bytes of pixels. The second half follows with its own tables and pixels and uses the same first 1,024 bytes. Each pixel has 2 bits and is twice as wide as high. The tables wrap round at 1,024 bytes, so the start of a table belongs to the bottom of the screen; Ojala's text has a table of this.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BFLI), CC0
- [recoil: `recoil.fu` line 11321](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11321)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 64
- [BFLI - New graphics modes 2](http://www.antimon.org/dl/c64/code/bfli.txt)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeBfli`

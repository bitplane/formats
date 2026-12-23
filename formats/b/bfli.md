---
id: bfli
name: "BFLI"
also_known_as: []
kinds: ["raster"]
extensions: ["bfli"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "BFLI"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bfli"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# BFLI

BFLI (Big Flexible Line Interpretation, or Big FLI) is a raster image file format for the Commodore 64.

A BFLI image is too large to display at full size on a C64, and must be scrolled vertically.

See also [Flexible Line Interpretation](../f/flexible-line-interpretation.md).

## How to recognise it

A BFLI file is exactly 33795 bytes long. It begins with bytes `FF 3B 62`.

Names other tools give it: `Big Flexible Line Interpretation bitmap`, `BFLI :bfli:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 33,795 bytes, 400 lines |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [C64Gfx](http://www.cs.tut.fi/~albert/Dev/C64Gfx/)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)

## Documentation

- <http://www.antimon.org/dl/c64/code/bfli.txt>
- [C64Gfx.lha](http://www.zimmers.net/anonftp/pub/cbm/crossplatform/graphics/Amiga/C64Gfx.lha) → man/bfli.doc

## Samples

- <http://www.cs.tut.fi/~albert/Dev/C64Gfx/examples.html>
- <http://whatis.rest7.com/how-to-open-bfli-file>
- [dexvert samples: bfli](https://sembiance.com/fileFormatSamples/image/bfli/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BFLI), CC0
- [recoil: `recoil.fu` line 11321](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11321)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 64

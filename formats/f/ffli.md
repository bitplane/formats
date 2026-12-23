---
id: ffli
name: "FFLI"
also_known_as: []
kinds: ["raster"]
extensions: ["ffli"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "<=1995"
date_basis: "sourced"
registry_ids:
  just_solve: "FFLI"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ffli"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# FFLI

FFLI (possibly an abbreviation of Flickering FLI; Flickering Flexible Line Interpratation) is a raster image format for Commodore 64 computers. On an actual C64, it is expected to be displayed using temporal dithering to average two frames together.

See also [Flexible Line Interpretation](../f/flexible-line-interpretation.md).

## How to recognise it

An FFLI file is exactly 26115 bytes in size. It begins with bytes `FF 3A 66`.

Names other tools give it: `Flickering Flexible Line Interpratation bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 26,115 bytes, two frames |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [C64Gfx](http://www.cs.tut.fi/~albert/Dev/C64Gfx/)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)

## Documentation

- [C64Gfx.lha](http://www.zimmers.net/anonftp/pub/cbm/crossplatform/graphics/Amiga/C64Gfx.lha) → man/ffli.doc

## Samples

- [C64Gfx.lha](http://www.zimmers.net/anonftp/pub/cbm/crossplatform/graphics/Amiga/C64Gfx.lha) → examples/parrot.ffli
- <http://whatis.rest7.com/how-to-open-ffli-file>
- [dexvert samples: ffli](https://sembiance.com/fileFormatSamples/image/ffli/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FFLI>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FFLI), CC0
- [recoil: `recoil.fu` line 11247](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11247)

---
id: godot
name: "GoDot"
also_known_as: []
kinds: ["raster"]
extensions: ["4bt"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "GoDot"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["goDot4bt", "goDotClip"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# GoDot

GoDot is an image processing program for the Commodore 64. This article is about its native "4Bit" image file format.

## How to recognise it

A GoDot image file begins with ASCII characters "`GOD0`".

Names other tools give it: `GoDot 4-bit graphics bitmap`, `GoDot :god:`, `GoDot Clip`, `GoDot clip :god:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | decodes the picture: full pictures and clips of any size, plain and packed |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)

## Documentation

[GoDot's 4Bit Graphics Format](http://www.godot64.de/english/4bit.htm)

### More links

- [GoDot web site](http://www.godot64.de/german/english.htm)

## Samples

- <http://www.godot64.de/download/4bits/>
- <http://whatis.rest7.com/how-to-open-4BT-file>
- [dexvert samples: goDot4bt](https://sembiance.com/fileFormatSamples/image/goDot4bt/)
- [dexvert samples: goDotClip](https://sembiance.com/fileFormatSamples/image/goDotClip/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=19206>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GoDot), CC0
- [dexvert: `src/format/image/goDot4bt.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/goDot4bt.js)
- [recoil: `recoil.fu` line 10640](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10640)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 178

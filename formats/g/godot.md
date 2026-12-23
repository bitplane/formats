---
id: godot
name: "GoDot"
also_known_as: []
kinds: ["raster"]
extensions: ["4bt", "clp"]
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
status: researched
needs: []
---

# GoDot

GoDot is a picture editor for the Commodore 64. Its own "4Bit" format holds any of the 16 colours for every pixel, which the computer itself cannot show on its screen.

## How to recognise it

| Signature | Extension | Kind | Source |
|---|---|---|---|
| `GOD0` | `.4bt` | full picture | TrID, RECOIL |
| `GOD1` | `.clp` | cut-out of any size | RECOIL |

Names other tools give it: `GoDot 4-bit graphics bitmap`, `GoDot :god:`, `GoDot Clip`, `GoDot clip :god:`.

## Versions and variants

See the table above. RECOIL also reads plain files of 32,002 bytes without a signature.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: full pictures and cut-outs, plain and packed; read only |
| view64 | decodes the picture |
| XnView | named in its format list, depth unknown |
| Konvertor, Tom's Editor | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GoDot's 4Bit Graphics Format](https://web.archive.org/web/20160312002720/http://godot64.de/english/4bit.htm) (2016 archive)
- [GoDot web site](http://www.godot64.de/german/english.htm)

## Samples

- <http://www.godot64.de/download/4bits/>
- <http://whatis.rest7.com/how-to-open-4BT-file>
- [dexvert samples: goDot4bt](https://sembiance.com/fileFormatSamples/image/goDot4bt/)
- [dexvert samples: goDotClip](https://sembiance.com/fileFormatSamples/image/goDotClip/)

## Original software

- [GoDot](http://www.godot64.de/german/english.htm), Commodore 64

## Related formats

None recorded yet.

## Technical specification

From RECOIL and the makers' page: 4 bits for each of 320 by 200 pixels. Cut-outs have their width and height, counted in blocks of 8 pixels, at offset 6. Files with a signature are packed.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=19206>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GoDot), CC0
- [dexvert: `src/format/image/goDot4bt.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/goDot4bt.js)
- [recoil: `recoil.fu` line 10640](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10640)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 178
- [GoDot's 4Bit Graphics Format](https://web.archive.org/web/20160312002720/http://godot64.de/english/4bit.htm) (archived)

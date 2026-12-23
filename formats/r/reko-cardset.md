---
id: reko-cardset
name: "REKO Cardset"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["reko", "rkp"]
mime_types: []
platforms: []
developers: []
first_released: "~1994"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "REKO Cardset"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rekoCardset"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# REKO Cardset

Pictures of playing cards for card games, all in one file. The format began on the Amiga, with a game called Klondike. Later kinds are for the PC.

## How to recognise it

Amiga: Files start with ASCII "`REKO`".

RKP 8: Files start with ASCII "`PCREKO`", followed by bytes `0x44 0x20`. Byte `0x08` (the bit depth) appears at offset 20.

RKP 16: Files start with ASCII "`PCREKO`", followed by bytes `0x00 0x00`. Byte `0x10` appears at offset 20.

RKP 24: Files apparently start with ASCII "`PCRKP`", followed by byte `0x00`. If the four bytes at offset 8 are all `0x00` (meaning the card size is variable), the cards use JPEG format. Otherwise, the cards use BMP format.

Names other tools give it: `Reko CardSet`.

## Versions and variants

| Kind | Begins with | Pictures | Source |
|---|---|---|---|
| Amiga | `REKO` | up to 256 colours, or the Amiga's HAM mode; 55, 59 or 68 cards | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/REKO_Cardset) |
| RKP 8 | `PCREKO`, `44 20` | 256 colours | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/REKO_Cardset) |
| RKP 16 | `PCREKO`, `00 00` | 15 bits per pixel | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/REKO_Cardset) |
| RKP 24 | `PCRKP`, `00` | [JPEG](../j/jpeg.md) or [BMP](../b/bmp.md) files | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/REKO_Cardset) |

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the Amiga and PC kinds |
| [reko2png](https://github.com/Sembiance/reko2png) (C) | converts to PNG |
| [sdiREKO-DT](http://aminet.net/package/util/dtype/sdiREKO-DT) (Amiga) | lets Amiga programs open `.reko` and `.rkp` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [sdiREKO-DT](http://aminet.net/package/util/dtype/sdiREKO-DT), Dirk Stöcker, 2003: the file `DataFormat.TXT` inside describes the Amiga kind

## Samples

- [dexvert samples: rekoCardset](https://sembiance.com/fileFormatSamples/image/rekoCardset/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From deark's source. The Amiga kind is big-endian:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 4 | `REKO` |
| 4 | 4 | length of what follows |
| 8 | 4 | length of one card |
| 12 | 2 | height |
| 14 | 2 | width, normally 88 |
| 16 | 4 | Amiga screen mode |
| 20 | 1 | bits per pixel |
| 21 | 1 | number of cards |

Then come the palette and the cards, one after another and not packed. The PC kinds are little-endian and have the width before the height.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/REKO_Cardset), CC0
- [deark: `modules/reko.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/reko.c)
- [dexvert: `src/format/image/rekoCardset.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/rekoCardset.js)
- <http://aminet.net/package/util/dtype/sdiREKO-DT>

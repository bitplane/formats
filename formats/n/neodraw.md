---
id: neodraw
name: "NeoDraw"
also_known_as: []
kinds: ["vector"]
extensions: ["teo"]
mime_types: []
platforms: ["Windows"]
developers: ["NeoSoft"]
first_released: "<=1996"
date_basis: "sourced"
registry_ids:
  just_solve: "NeoDraw"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["neoDrawDrawing"]
opened_by: "original software"
status: researched
needs: ["versions", "specification", "reverse engineering", "documentation"]
---

# NeoDraw

Drawings from NeoDraw, a program by NeoSoft for drawing with lines and shapes on Windows 3.x.

## How to recognise it

Begins with `54 65 6F 1A` ("Teo" and the byte 1A). The extension is `.teo`. NeoDraw's palette files begin with "Pal" and the same byte.

Names other tools give it: `NeoDraw drawing`.

## Versions and variants

The program was first sold as "Vincent" by the small French firm B&L Logiciels, says a Czech magazine of 1996. NeoSoft took it over.

## What opens it

| Program | What it does |
|---|---|
| NeoDraw (Windows 3.x) | the original program |

No other program that opens it was found.

## Documentation

None found.

## Samples

- [dexvert samples: neoDrawDrawing](https://sembiance.com/fileFormatSamples/image/neoDrawDrawing/)

## Original software

- NeoDraw 2.1, for 16-bit Windows, shareware: [neodrw.zip](http://cd.textfiles.com/pier/pier09/cdrom/011/neodrw.zip) or [nd21.zip](https://www.sac.sk/download/graph/nd21.zip). It writes `.teo` files.
- According to dexvert, which runs the program, it can save WMF files.

## Related formats

- [NeoPaint](../n/neopaint-mask-stamp-pattern.md), [NeoBook](../n/neobook-cartoon.md): other programs from NeoSoft
- [WMF](../w/windows-metafile.md): can be saved from the program

## Technical specification

Not known.

## Open questions and notes

- Not to be confused with the drawing part of NeoOffice, or with [NEOchrome](../n/neochrome.md).

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/NeoDraw>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NeoDraw), CC0
- [dexvert: `src/format/image/neoDrawDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/neoDrawDrawing.js)
- [dexvert: `src/program/image`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/program/image)
- [TrID's definitions](https://mark0.net/soft-trid-deflist.html)
- [Amatérské Radio 6/1996: NeoDraw (in Czech)](https://archive.org/details/amaterske_radio_1996)

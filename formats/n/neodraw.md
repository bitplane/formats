---
id: neodraw
name: "NeoDraw"
also_known_as: []
kinds: ["vector"]
extensions: ["teo"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=1996"
date_basis: "sourced"
registry_ids:
  just_solve: "NeoDraw"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["neoDrawDrawing"]
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# NeoDraw

NeoDraw is a vector graphics editor for Windows 3.x, developed by NeoSoft. It has a native .teo graphics format.

## How to recognise it

TEO files are observed to start with bytes `'T' 'e' 'o' 0x1a`.

Names other tools give it: `NeoDraw drawing`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| neoDraw (run by dexvert, win7) | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [NeoDraw v2.1](http://cd.textfiles.com/pier/pier09/cdrom/011/neodrw.zip) ([another copy](https://www.sac.sk/download/graph/nd21.zip))

## Documentation

None found yet.

## Samples

- [dexvert samples: neoDrawDrawing](https://sembiance.com/fileFormatSamples/image/neoDrawDrawing/)

## Original software

- NeoDraw 2.1; Windows 16-bit; shareware
- Where: NeoDraw 2.1, neodrw.zip at textfiles.com
- Exports: WMF, by dexvert's script for the original program
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Disambiguation

Not to be confused with:
- NeoOffice Draw - a component of NeoOffice<https://en.wikipedia.org/wiki/NeoOffice>
- NeoPaint - a better-known NeoSoft product <https://en.wikipedia.org/wiki/NeoPaint>
- [NEOchrome](../n/neochrome.md)

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/NeoDraw>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NeoDraw), CC0
- [dexvert: `src/format/image/neoDrawDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/neoDrawDrawing.js)
- [dexvert: `src/program/image`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/program/image)

---
id: dr2d
name: "DR2D"
also_known_as: []
kinds: ["vector"]
extensions: ["dr2d"]
mime_types: []
platforms: ["Amiga"]
developers: ["Taliesin", "Stylus"]
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "DR2D"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dr2d"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# DR2D

DR2D is an [IFF](https://fileformats.archiveteam.org/wiki/IFF) format for 2D vector drawings on the Amiga. It is the native format of the drawing program ProVector.

## How to recognise it

Files begin with `FORM`, a 4-byte size, and `DR2D`, usually followed by `DRHD`.

Names other tools give it: `IFF data, DR2D 2-D object`, `IFF 2-D Object standard format`.

## Versions and variants

No versions are known. Drawings can be nested inside each other.

## What opens it

| Program | What it does |
|---|---|
| ProVector (Amiga) | original program: reads and writes |
| DR2DtoPS | converts to PostScript; it comes with the specification |
| DrawStudio (Amiga) | imports it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DR2D IFF 2-D Objects](https://wiki.amigaos.net/wiki/DR2D_IFF_2-D_Objects), AmigaOS wiki: the full specification
- [dr2d.lha](https://aminet.net/package/docs/misc/dr2d) on Aminet: "IFF DR2D Specifications and Examples", by Ross Cunniff of Stylus

## Samples

- <https://aminet.net/package/pix/misc/opdsdclip>
- [dexvert samples: dr2d](https://sembiance.com/fileFormatSamples/image/dr2d/)

## Original software

- [ProVector 2.1](http://www.classicamiga.com/content/view/4568/175/), Amiga

## Related formats

- [DrawStudio](../d/drawstudio.md), [DesignWorks drawing](../d/designworks-drawing.md): drawing formats of other Amiga programs, also IFF

## Technical specification

Big-endian IFF; numbers are 32-bit floating point. Three groups of chunks:

- For the whole drawing: `DRHD` (its corners; required), `PPRF` (page settings as text, such as `Units=Inch`), `CMAP` (colours), `FONS` (fonts) and others
- Attributes, which apply to the objects that follow: fill, line colour, dashes
- Objects: polygons, text and bitmaps

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DR2D), CC0
- [dexvert: `src/format/image/dr2d.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/dr2d.js)
- <https://aminet.net/docs/misc/dr2d.readme>
- [AmigaOS wiki: DR2D](https://wiki.amigaos.net/wiki/DR2D_IFF_2-D_Objects)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IFF 2-D Object standard format)

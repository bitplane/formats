---
id: epoc-sketch
name: "EPOC Sketch"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Psion"]
developers: []
first_released: "~1997"
date_basis: "estimate, with a sourced limit of >=1989"
registry_ids:
  just_solve: "EPOC Sketch"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["epocSketch"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# EPOC Sketch

EPOC Sketch (also known as Psion Series 5 Sketch, Psion Sketch, or S5 Sketch) is a raster image file format associated with Psion's EPOC operating system. It has a lot in common with [EPOC MBM](../e/epoc-mbm.md), but is somewhat more sophisticated.

## How to recognise it

Files begin with bytes `37 00 00 10 6D 00 00 10 7D 00 00 10 9C F9 08 55`.

Names other tools give it: `EPOC/Psion Sketch bitmap`, `deark: epocimage (EPOC Sketch)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| konvertor (run by dexvert, win7) | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Psiconv](http://software.frodo.looijaard.name/psiconv/) (must be built with [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) library in order to support EPOC Sketch)
- [deark](https://entropymine.com/deark/)

## Documentation

- [Format info from Psiconv](http://software.frodo.looijaard.name/psiconv/formats/Sketch_File.html)

## Samples

- <http://www.pscience5.net/LFDocs.htm> → [clip5art.zip](http://www.pscience5.net/lost/clip5art.zip)
- [ColourIcons_A-C.zip](http://www.pscience5.net/downloads/ColourIcons_A-C.zip) → CalcCRC icon.zip
- [dexvert samples: epocSketch](https://sembiance.com/fileFormatSamples/image/epocSketch/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/EPOC_(operating_system)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/EPOC_Sketch), CC0
- [deark: `modules/epocimage.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/epocimage.c)
- [dexvert: `src/format/image/epocSketch.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/epocSketch.js)

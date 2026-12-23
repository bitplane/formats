---
id: pixia
name: "Pixia"
also_known_as: []
kinds: ["raster"]
extensions: ["pxa"]
mime_types: []
platforms: []
developers: []
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "Pixia"
  pronom: []
  wikidata: ["Q28207028"]
  loc: []
  dexvert: ["pixia"]
opened_by: "PNGCrushCS only"
status: draft
needs: ["versions", "specification"]
---

# Pixia

Pixia is a freeware graphics editor. This article covers its native layered raster graphics format, usually called PXA. The English edition of Pixia appears to name the format Phierha (which is supposedly the name of an advanced version of Pixia).

Some or all PXA files contain an extra copy of the image, in [JPEG](../j/jpeg.md) format.

## How to recognise it

PXA files apparently begin with the ASCII signature "`Pixia`".

Names other tools give it: `Pixia bitmap`, `Pixia :pxa:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: real sample files; ten samples; reads the layer data, not only the preview; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |
| tomsViewer (run by dexvert, win7) | another old program |

PNGCrushCS says its layout came from: real sample files.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Pixia](http://www.pixia.jp/)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (May display only the JPEG preview of the image, not the full-quality original.)

## Documentation

### More links

- [Pixia](https://en.wikipedia.org/wiki/Pixia)

## Samples

- [dexvert samples: pixia](https://sembiance.com/fileFormatSamples/image/pixia/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- the wiki warns that XnView may show only the JPEG preview

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Pixia>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Pixia), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Pixia`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Pixia)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 347
- [dexvert: `src/format/image/pixia.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pixia.js)

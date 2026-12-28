---
id: pixia
name: "Pixia"
also_known_as: []
kinds: ["raster"]
extensions: ["pxa"]
mime_types: []
platforms: ["Windows"]
developers: ["Isao Maruoka"]
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "Pixia"
  pronom: []
  wikidata: ["Q28207028"]
  loc: []
  dexvert: ["pixia"]
opened_by: "unproven decoder only"
status: researched
needs: []
---

# Pixia

Pixia is a freeware graphics editor. This article covers its native layered raster graphics format, usually called PXA. The English edition of Pixia appears to name the format Phierha (which is supposedly the name of an advanced version of Pixia).

Some or all PXA files contain an extra copy of the image, in [JPEG](../j/jpeg.md) format.

## How to recognise it

PXA files apparently begin with the ASCII signature "`Pixia`".

Names other tools give it: `Pixia bitmap`, `Pixia :pxa:`.

## Versions and variants

| Version | What differs |
|---|---|
| 2 | each layer's opacity is its second plane |
| 3 and later | opacity is the first plane |

From PNGCrushCS. Pixia itself came out in 1998 ([Wikipedia](https://en.wikipedia.org/wiki/Pixia)); how its versions match the file versions was not found.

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
- [Pixia](https://web.archive.org/web/20121229173139/http://www.pixia.jp/) (archived copy)

## Documentation

### More links

- [Pixia](https://en.wikipedia.org/wiki/Pixia)

## Samples

- [dexvert samples: pixia](https://sembiance.com/fileFormatSamples/image/pixia/)

## Original software

- [Kompuutteri Kaikille 2/2002](https://archive.org/details/kompuutteri-kaikille-2-2002) (Finnish), a magazine disc with Pixia 2.4
- [K-CD 2002-11](https://archive.org/details/KCD200211) and [K-CD 2003-07](https://archive.org/details/kcd2003-07) (Danish), magazine discs with Pixia 2.5

None of them was opened for this page.

## Related formats

- [JPEG](../j/jpeg.md): the preview

## Technical specification

The only layout found is from PNGCrushCS, which worked it out from ten samples. A 45,796-byte header has room for 64 layers. A JPEG preview usually follows; it is scaled, so it is not the real picture. Then come the layers, each run-length coded: first the colours, then one or more 8-bit planes for opacity and masks.

## Open questions and notes

- the wiki warns that XnView may show only the JPEG preview

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Pixia>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Pixia), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Pixia`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Pixia)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 347
- [dexvert: `src/format/image/pixia.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pixia.js)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Pixia bitmap)
- <https://en.wikipedia.org/wiki/Pixia>

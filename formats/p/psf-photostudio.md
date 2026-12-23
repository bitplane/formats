---
id: psf-photostudio
name: "PSF (PhotoStudio)"
also_known_as: []
kinds: ["raster"]
extensions: ["psf"]
mime_types: []
platforms: []
developers: []
first_released: "~1997"
date_basis: "estimate, with a sourced limit of >=1994"
registry_ids:
  just_solve: "PSF (PhotoStudio)"
  pronom: ["fmt/1832"]
  wikidata: ["Q28205464"]
  loc: []
  dexvert: ["photoStudio"]
opened_by: "PNGCrushCS only"
status: draft
needs: ["date", "versions", "specification"]
---

# PSF (PhotoStudio)

PSF is a proprietary raster image file format associated with the ArcSoft PhotoStudio photo editing software as well as ArcSoft PhotoImpression software. A version of PhotoStudio/Impression was included with some Canon digital cameras.

## How to recognise it

PSF begin with the hex values `46 53 50 41` or `FSPA` in ASCII. The files also appear to have [JPEG](../j/jpeg.md) data encoded within the file after the proprietary header.

Names other tools give it: `photoStudio bitmap`, `PhotoStudio File :psf:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| ArcSoft PhotoStudio File | not given | [fmt/1832](https://pronom.nationalarchives.gov.uk/fmt/1832) |

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | unpacks the pictures inside: layout from: real sample files; steps over a wrapper to an ordinary picture; layers, if any, are not mentioned; own claims: written files checked with IrfanView |
| XnView | named in its format list, depth unknown |
| imageAlchemy (run by dexvert, dos) | another old program |
| graphicWorkshopProfessional (run by dexvert, win7) | another old program |
| picturePublisher (run by dexvert, win7) | another old program |
| tomsViewer (run by dexvert, win7) | another old program |

PNGCrushCS says its layout came from: real sample files.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [ArcSoft PhotoStudio](http://www.arcsoft.com/photostudio/)
- [Canon Photo Home Edition](https://archive.org/details/canon-photo-home-edition-win-mac-2000)

## Documentation

### More links

- [PhotoStudio FAQ](https://web.archive.org/web/20111118114851/<http://www.arcsoft.com/support/photostudio/faqs.html)> → "What is a PSF file?"
- [Trid PSF definition](https://github.com/digipres/digipres.github.io/blob/master/_sources/registries/trid/triddefs_xml/bitmap-psf.trid.xml)

## Samples

- [dexvert samples: photoStudio](https://sembiance.com/fileFormatSamples/image/photoStudio/)
- 3 or more local, beginning "FSPA"

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Sample File

- [Sample PSF file](https://archive.org/download/canon-photo-home-edition-win-mac-2000/CanonPhoto_HomeEdition_Win-Mac_2000.iso/CPhotoH%2FContents%2FFrames%2Ffirewrks.psf)
- [PhotoImpression Disc with PSF samples](https://archive.org/details/ArcSoftPhotoImpression42003)
- [dexvert samples](https://sembiance.com/fileFormatSamples/image/photoStudio)

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/ArcSoft>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PSF_(PhotoStudio)), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/PhotoStudio`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PhotoStudio)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 338
- [dexvert: `src/format/image/photoStudio.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/photoStudio.js)

---
id: psf-photostudio
name: "PSF (PhotoStudio)"
also_known_as: []
kinds: ["raster"]
extensions: ["psf"]
mime_types: []
platforms: ["Windows"]
developers: ["ArcSoft"]
first_released: "~1997"
date_basis: "estimate, with a sourced limit of >=1994"
registry_ids:
  just_solve: "PSF (PhotoStudio)"
  pronom: ["fmt/1832"]
  wikidata: ["Q28205464"]
  loc: []
  dexvert: ["photoStudio"]
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# PSF (PhotoStudio)

PSF is a proprietary raster image file format associated with the ArcSoft PhotoStudio photo editing software as well as ArcSoft PhotoImpression software. A version of PhotoStudio/Impression was included with some Canon digital cameras.

## How to recognise it

PSF files begin with the hex values `46 53 50 41` or `FSPA` in ASCII. The files also appear to have [JPEG](../j/jpeg.md) data encoded within the file after the proprietary header.

Tyler Thorsted found `46 53 50 41 03 00 00 00` in all the files he had, and thinks that the 3 may be a version.

Names other tools give it: `photoStudio bitmap`, `PhotoStudio File :psf:`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS | reads the JPEG or PNG picture inside |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: real sample files.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [ArcSoft PhotoStudio](https://web.archive.org/web/20121228025011/http://www.arcsoft.com/photostudio/) (archived copy)
- [Canon Photo Home Edition](https://archive.org/details/canon-photo-home-edition-win-mac-2000)

## Documentation

### More links

- [PhotoStudio FAQ](https://web.archive.org/web/20111118114851/http://www.arcsoft.com/support/photostudio/faqs.html) → "What is a PSF file?"
- [Trid PSF definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/b/bitmap-psf.trid.xml)
- [PNGCrushCS: `PhotoStudioFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PhotoStudio/PhotoStudioFile.cs)

## Samples

- [dexvert samples: photoStudio](https://sembiance.com/fileFormatSamples/image/photoStudio/)
- [PhotoImpression 4](https://archive.org/details/photo-impression-4): 270 files, in the folders `Calendar`, `Fantasy`, `Frames` and `Greeting`
- [ArcSoft for Cameras](https://archive.org/details/arc-soft-for-cameras): 730 files below `PhotoImp/Contents`

## Original software

- [ArcSoft PhotoStudio 1.5 SE](https://archive.org/details/arc-soft-photo-studio-1.5-for-windows-se-1995) (1995) for Windows. Whether this version has the format already wasn't checked
- [ArcSoft PhotoStudio 2000 SE](https://archive.org/details/ArcSoftPhotoStudio2000SE) (2000) for Windows
- [ArcSoft PhotoImpression 4](https://archive.org/details/arcsoft-photoimpression-version-4.0.1.64) (2002) for Windows
- [ArcSoft PhotoStudio 5.5](https://archive.org/details/photo-studio-5.5) (2005) for Windows

None of them was opened for this page.

## Related formats

- [PhotoStudio stamp](../p/photostudio-stamp.md)

## Technical specification

After `FSPA` and some details comes an ordinary [JPEG](../j/jpeg.md) or [PNG](../p/png.md) picture. PNGCrushCS worked this out from real files. ArcSoft says the format keeps transparency. How layers are stored was not found.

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
- <https://web.archive.org/web/20111118114851/http://www.arcsoft.com/support/photostudio/faqs.html>
- [Tyler Thorsted's notes on ArcSoft files](https://github.com/thorsted/PRONOM_Research/tree/1da3769e7a1c3596b0746edbaa9e67a271b8fd28/Submissions/ArcSoft%20Formats)

---
id: arcsoft-album-slide-show
name: "Arcsoft Album/Slide Show"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["abm", "sld"]
mime_types: []
platforms: ["Windows"]
developers: ["ArcSoft"]
first_released: "?2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Arcsoft Album/Slide Show"
  pronom: ["fmt/1833"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "specification", "samples", "original software", "reverse engineering"]
---

# Arcsoft Album/Slide Show

ArcSoft [PhotoStudio](https://fileformats.archiveteam.org/wiki/PSF_(PhotoStudio))/Impression/[PhotoBase](https://fileformats.archiveteam.org/wiki/PhotoBase) software often came bundled with digital cameras for simple image editing on Mac and Windows. (source: <https://en.wikipedia.org/wiki/ArcSoft>) (source: <https://en.wikipedia.org/wiki/PhotoImpression>) Albums of collected images could be created for easy organization. Software would store the path to each image in album in a format with extension ABM.

The files hold a list of pictures, not the pictures themselves.

## How to recognise it

Album files (`.abm`) begin with the text `PALM`. Slide show files (`.sld`) are said to have the same form. Other programs use both extensions, among them AutoCAD for `.sld`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| ArcSoft Album and SlideShow Files for PhotoStudio and PhotoImpression | not given | [fmt/1833](https://pronom.nationalarchives.gov.uk/fmt/1833) |

## What opens it

No open reader for the full picture was found.

## Documentation

None found yet.

## Samples

- [PhotoImpression 4 installer with ABM Samples](https://archive.org/download/photo-impression-4)
- [PhotoSuite Software](https://archive.org/details/ds-3868-3989)

## Original software

- Where: many ArcSoft discs are on archive.org; which program writes this file was not checked

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### File Information

ABM Album Files begin with the ascii string `PALM` for the first four bytes.
SLD Slide Show Files have the same format (PhotoBase v2) and describe the slide show parameters. File is dependent on a slideshow.exe executable and referenced image files. (source: <https://archive.org/details/manualzz-id-1164777/page/n27/mode/2up>)

## Open questions and notes

- PRONOM names PhotoStudio and PhotoImpression as the programs that write the files; the wiki also names PhotoBase. Which versions do was not found.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Arcsoft_Album/Slide_Show), CC0

---
id: image-librarian
name: "Image Librarian"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["ril"]
mime_types: []
platforms: ["Windows"]
developers: ["Richard L.F. van Paasen"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "Image Librarian"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "reverse engineering"]
---

# Image Librarian

Image Librarian is an image file cataloguing utility for Windows 3.x, developed by Richard L.F. van Paasen. Its native .ril library format contains information about a set of raster image files: thumbnail images, file locations, and other metadata.

## How to recognise it

RIL files start with ASCII "`RIL`", followed by what is presumably a format version number, e.g. "`1.0`" or "`1.5`".

All files that TrID saw also have `RIL` at offset 21.

## Versions and variants

Files with version 1.0 and 1.5 are known (TrID).

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Image Librarian v1.0](http://cd.textfiles.com/cica/cica9608/disk2/DISC2/GRAPHICS/IMGLIB01.ZIP)
- [Image Librarian v2.0a](https://www.sac.sk/download/graph/imglib20.zip)

## Documentation

None found yet.

## Samples

- [Image Librarian 0.1](https://archive.org/details/IMGLIB01_ZIP), inside `IMGLIB01.ZIP`: `EXAMPLE1.RIL` and `EXAMPLE2.RIL`. They were not opened

## Original software

- [Image Librarian 1.0](http://cd.textfiles.com/cica/cica9608/disk2/DISC2/GRAPHICS/IMGLIB01.ZIP), Windows 3.x
- [Image Librarian 2.0a](https://www.sac.sk/download/graph/imglib20.zip), Windows
- [Image Librarian 0.1](https://archive.org/details/IMGLIB01_ZIP) (1996), as the title at the Internet Archive has it. Its package has the same name as the one listed here as 1.0

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Image_Librarian>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Image_Librarian), CC0
- <https://archive.org/details/IMGLIB01_ZIP>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Image Librarian archive (v1.0))

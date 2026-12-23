---
id: hsi-jpeg
name: "HSI JPEG"
also_known_as: []
kinds: ["raster"]
extensions: ["hsi", "jpg"]
mime_types: []
platforms: []
developers: ["Handmade Software"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "HSI JPEG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# HSI JPEG

HSI JPEG is a proprietary raster graphics format associated with [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy), and other products from Handmade Software. It is related to [JPEG](../j/jpeg.md), but has special features to better support image regions that have only a small number of colors.

## How to recognise it

Files begin with `hsi1`. The extension is `.hsi`; Image Alchemy's manual says `.jpg`.

## Versions and variants

None were found.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Image Alchemy (Handmade Software, closed) | original program: JPEG variant for images with few colours |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy)

## Documentation

- [Image Alchemy manual](https://archive.org/details/alchemy.1.10.tar), archive.org
- [alchemy.doc](https://discmaster.textfiles.com/view/4573/ClipArt%20Heaven%202.iso/utility/alch162/alchemy.doc) on DiscMaster, from the ArchiveTeam wiki; not checked

## Samples

None recorded yet.

## Original software

- [Image Alchemy 1.10](https://archive.org/details/alchemy.1.10.tar), Linux, archive.org; writes the format

## Related formats

- [JPEG](../j/jpeg.md): what it is based on
- [HSI Raw](../h/hsi-raw.md): by the same makers

## Technical specification

What the ArchiveTeam wiki says:

### Format details

An HSI JPEG file contains what looks like an embedded [JPEG](../j/jpeg.md) file, but which isn't quite in standard JPEG format.

## Open questions and notes

- "a combination of JPEG and LZW compression"
- also written by GIF2JPG
- PNGCrushCS has a request for this format: [issue 822](https://github.com/Hawkynt/PNGCrushCS/issues/822)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/HSI_JPEG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HSI_JPEG), CC0
- <https://archive.org/details/alchemy.1.10.tar>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (HSI JPEG bitmap)

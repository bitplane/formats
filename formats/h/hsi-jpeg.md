---
id: hsi-jpeg
name: "HSI JPEG"
also_known_as: []
kinds: ["raster"]
extensions: ["hsi", "jpg"]
mime_types: []
platforms: []
developers: []
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "HSI JPEG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# HSI JPEG

HSI JPEG is a proprietary raster graphics format associated with [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy), and other products from Handmade Software. It is related to [JPEG](../j/jpeg.md), but has special features to better support image regions that have only a small number of colors.

## How to recognise it

Image Alchemy's documentation says that the file extension is .jpg, but most or all versions of the software actually use .hsi.

Files begin with ASCII "`hsi1`".

## Versions and variants

None recorded yet.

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

- Notes: partial notes on the wiki; starts "hsi1"

## Samples

None recorded yet.

## Original software

- Image Alchemy; DOS, Linux; full program
- Where: Image Alchemy is in dexvert's repository (DOS) and on archive.org (1.10 for Linux, with the user manual)
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

An HSI JPEG file contains what looks like an embedded [JPEG](../j/jpeg.md) file, but which isn't quite in standard JPEG format.

## Open questions and notes

- "a combination of JPEG and LZW compression"
- also written by GIF2JPG
- Other work: PNGCrushCS open issue #822 (HSI Raw / HSI JPEG (Handmade Software Image Alchemy))

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/HSI_JPEG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HSI_JPEG), CC0
- <https://archive.org/details/alchemy.1.10.tar>
- <https://discmaster.textfiles.com/view/4573/ClipArt> Heaven 2.iso/utility/alch162/alchemy.doc

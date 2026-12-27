---
id: siemens-mobile-bmx
name: "Siemens Mobile BMX"
also_known_as: []
kinds: ["raster"]
extensions: ["bmx"]
mime_types: []
platforms: ["mobile phones"]
developers: ["Siemens"]
first_released: "<=2002"
date_basis: "sourced limit: the draft manual of the Siemens S55, June 2002"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "reverse engineering", "specification"]
---

# Siemens Mobile BMX

Small moving pictures for some Siemens mobile phones, such as the S55. They could be sent in an EMS message. A file holds four frames, one above the other.

## How to recognise it

No mark is known. Sixteen files on the CD of the Siemens S55 are 318 or 320 bytes long. A black-and-white BMP of 16x64 pixels with the usual headers has 318, so the files may be plain BMP files. They were not opened to see.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Siemens S55 user manual](https://www.mobile-review.com/preview/image/2002/s55/s55manual.pdf), draft of June 2002 (PDF): the phone's bitmap viewer shows `.bmx` files as animations. An animation in an EMS message has four black-and-white pictures of 8x8 or 16x16 pixels
- [FileInfo: `.bmx`](https://fileinfo.com/extension/bmx): a short description

## Samples

- [CD of the Siemens S55](https://archive.org/details/samsung-s55), November 2002: sixteen files in the folder `extras/3 EMS Animations`, for example `Butterfly.bmx`. The item's address says "samsung" by mistake

## Original software

- The program is in the phone: the bitmap viewer of the Siemens S55. The [CD of the S55](https://archive.org/details/samsung-s55), November 2002, has the programs for the PC and ready animations.

It was not opened for this page.

## Related formats

- [BMP](../b/bmp.md): FileInfo says that a BMP viewer can open the files

## Technical specification

FileInfo says that the file is a bitmap, for example 16x64 pixels for four frames of 16x16. The manual of the S55 gives four pictures of 16x16 pixels too.

## Open questions and notes

- PNGCrushCS has a reader with this name. Its own notes say that the layout is made up and that files from a phone are not expected to open.

## Sources

- Date: [Siemens S55 user manual](https://www.mobile-review.com/preview/image/2002/s55/s55manual.pdf)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 406
- <https://fileinfo.com/extension/bmx>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/SiemensBmx`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/SiemensBmx)
- [Siemens S55 user manual](https://www.mobile-review.com/preview/image/2002/s55/s55manual.pdf)
- [List of the files on the CD of the S55](https://archive.org/download/samsung-s55/S55.iso/)

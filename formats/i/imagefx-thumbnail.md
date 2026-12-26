---
id: imagefx-thumbnail
name: "ImageFX thumbnail (IFF NAIL)"
also_known_as: ["NAIL", "IFF-NAIL", "Nailfile"]
kinds: ["raster"]
extensions: ["info"]
mime_types: []
platforms: ["Amiga"]
developers: ["Nova Design"]
first_released: "<=1999"
date_basis: "sourced limit: akNAIL datatype"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "viewer or converter"
status: researched
needs: ["reverse engineering"]
---

# ImageFX thumbnail (IFF NAIL)

Small preview pictures that ImageFX, a photo program for the Amiga, makes for its file browser. The file stands beside the picture and has the ending `.info`, so the Workbench can mistake it for an icon. The layout was worked out for this page.

## How to recognise it

The file starts with `FORM`, a 32-bit size and `NAIL`. A real Amiga icon starts with E3 10 (hexadecimal) instead.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ImageFX (Amiga, closed) | the program itself |
| akNAIL.datatype (Amiga, closed) | lets Amiga programs read the thumbnails, 12-bit and 24-bit |
| Nailer (Amiga) | has ImageFX make thumbnails for whole discs |

The 24-bit kind was read for this page with the layout below.

## Documentation

No description was found. The layout below comes from the files themselves.

- [akNAIL.datatype](https://aminet.net/package/util/dtype/akNAIL-dt) at Aminet: the two kinds, and the ending
- [Nailer](https://aminet.net/package/gfx/ifx/Nailer) at Aminet: how the thumbnails are made

## Samples

- [CD 6 of Amiga Active](https://archive.org/details/aacd-06) (March 2000): 11 thumbnails in `AACD/WebSites/Sites/BuiltWithAmiga/pics`, with names like `BWA_648_60.gif.nail.info`

## Original software

- [Nailer](https://aminet.net/package/gfx/ifx/Nailer) (2000) and [akNAIL.datatype 45.70](https://aminet.net/package/util/dtype/akNAIL-dt) at Aminet

They were not run for this page. ImageFX itself wasn't found.

## Related formats

- [ILBM](../i/ilbm.md): its head has the same fields
- [Amiga Workbench icon](../a/amiga-workbench-icon.md): the real `.info` file

## Technical specification

Tested on 11 files, all of the 24-bit kind. They unpack to the last byte. All numbers have the high byte first.

It is an ordinary IFF file with three chunks: `NHDR`, `NDSC` and `NBDY`.

`NHDR` has 20 bytes, with the fields of `BMHD` in an ILBM picture:

| Offset | Size | What it is |
|---|---|---|
| 0 | 2 | width, up to 64 |
| 2 | 2 | height, up to 40 |
| 4 | 4 | 0 |
| 8 | 1 | 24, bits in a pixel |
| 9 | 1 | 0 |
| 10 | 1 | 1, packed |
| 11 | 3 | 0 |
| 14 | 2 | 1 and 1, shape of a pixel |
| 16 | 4 | width and height again |

`NDSC` has 16 bytes:

| Offset | Size | What it is |
|---|---|---|
| 0 | 2 | width of the real picture |
| 2 | 2 | its height |
| 4 | 4 | 24, 0, 0, 0 |
| 8 | 4 | not known; differs between files |
| 12 | 4 | FF FF FF FF |

`NBDY` holds the whole red picture, then the whole green one, then the whole blue one, with 1 byte in a pixel and the top row first. The three are packed together as one run, with the PackBits method of ILBM.

The 12-bit kind wasn't seen. It has 12 instead of 24 at offset 8 of `NHDR`: the rules by which Directory Opus tells the two kinds apart, on the same CD, look at that byte. A thumbnail on another disk than its picture also stores the path of the picture somewhere. By the text that comes with Nailer, some programs crash if that path has an odd number of letters.

## Open questions and notes

- How the pixels of the 12-bit kind are stored
- Where the path of the picture stands

## Sources

- Date: [akNAIL.datatype](https://aminet.net/package/util/dtype/akNAIL-dt), whose readme gives 1999 as its first year
- The layout: 11 files of [CD 6 of Amiga Active](https://archive.org/details/aacd-06)
- [Nailer](https://aminet.net/package/gfx/ifx/Nailer)
- The mark of the 12-bit kind: the file types `ImageFX, 12bit thumbnail` and `ImageFX, 24bit thumbnail` for Directory Opus, in `AACD/Magazine/Masterclass/MagnumOpus/Filetypes` of the same CD

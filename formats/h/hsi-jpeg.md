---
id: hsi-jpeg
name: "HSI JPEG"
also_known_as: []
kinds: ["raster"]
extensions: ["hsi", "jpg"]
mime_types: []
platforms: ["DOS", "Linux"]
developers: ["Handmade Software"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "HSI JPEG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# HSI JPEG

HSI JPEG is a proprietary raster graphics format associated with [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy), and other products from Handmade Software. It is related to [JPEG](../j/jpeg.md), but has special features to better support image regions that have only a small number of colors.

## How to recognise it

Files begin with `hsi1`, says the ArchiveTeam wiki. The extension is `.hsi`; Image Alchemy's manual says `.jpg`.

## Versions and variants

None were found.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Image Alchemy (Handmade Software, closed) | original program: reads and writes it, with 256 colours |
| GIF2JPG (Handmade Software, closed) | uses the format |

This comes from the manual of Image Alchemy. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy)

## Documentation

- [Image Alchemy manual](https://archive.org/details/manualzilla-id-5894277), page 165: what the format is for, but not its layout; also [as PDF](http://tex.imm.uran.ru/alchemy.pdf)
- `ALCHEMY.DOC` in the package of [version 1.6](https://archive.org/details/msdos_shareware_fb_ALCH16) (May 1992): the same text
- [alchemy.doc](https://discmaster.textfiles.com/view/4573/ClipArt%20Heaven%202.iso/utility/alch162/alchemy.doc) on DiscMaster, from the ArchiveTeam wiki; not checked

## Samples

- In the collection [pronom-research](https://github.com/glepore70/pronom-research/tree/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/i/im): [`sls.im`](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/i/im/sls.im) (7,130 bytes), [`sl4s.im`](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/i/im/sl4s.im) (13,740 bytes), [`KanTri.im`](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/i/im/KanTri.im) (15,220 bytes). The collection calls them HSI JPEG and gives `hsi` and a line feed (hex `68 73 69 0A`) as their first bytes, not `hsi1`. So they are perhaps another form

## Original software

- [Image Alchemy 1.5.1](https://archive.org/details/msdos_shareware_fb_ALCV151) (December 1991), DOS
- [Image Alchemy 1.6](https://archive.org/details/msdos_shareware_fb_ALCH16) (May 1992), DOS, with its manual and an addendum as text files
- [Image Alchemy 1.10](https://archive.org/details/alchemy.1.10.tar) (1997), Linux; its page says that it works on a modern Linux once the old library `libc.so.5` is installed

The option `--j` writes the format. The file `SAMPLE.JPG` in the DOS packages is an ordinary JPEG.

## Related formats

- [JPEG](../j/jpeg.md): what it is based on
- [HSI Raw](../h/hsi-raw.md): by the same makers

## Technical specification

What the ArchiveTeam wiki says:

### Format details

An HSI JPEG file contains what looks like an embedded [JPEG](../j/jpeg.md) file, but which isn't quite in standard JPEG format.

### What the manual says

The format is for pictures with a palette of 256 colours. They often have large areas with only one or two colours, which JPEG packs badly and LZW packs well. The file is a mix of both. It can't be read as JPEG or JFIF. The makers offered the layout to anyone who asked.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 822](https://github.com/Hawkynt/PNGCrushCS/issues/822)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/HSI_JPEG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HSI_JPEG), CC0
- <https://archive.org/details/alchemy.1.10.tar>
- [Image Alchemy manual](https://archive.org/details/manualzilla-id-5894277)
- `ALCHEMY.DOC` of [Image Alchemy 1.6](https://archive.org/details/msdos_shareware_fb_ALCH16)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (HSI JPEG bitmap)

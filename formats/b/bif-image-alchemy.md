---
id: bif-image-alchemy
name: "BIF (Image Alchemy)"
also_known_as: ["Binary Information File"]
kinds: ["raster"]
extensions: ["bif"]
mime_types: []
platforms: ["DOS", "Windows", "Unix"]
developers: ["Handmade Software"]
first_released: "<=1992"
date_basis: "sourced; 1992-05"
registry_ids:
  just_solve: "BIF (Image Alchemy)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "second reader"]
---

# BIF (Image Alchemy)

BIF (Binary Information File) is a text-based file format associated with [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy) v1.5+. A BIF file references and describes the format of a particular [raw bitmap](../r/raw-bitmap.md) file. Assuming the raw bitmap file is also present, a BIF file can be treated as if it were an image file.

## How to recognise it

The first line of the file is `BIF`. The extension is `.bif`.

## Versions and variants

The manual names the `.bif` that a person writes to describe a file, and five kinds of data that the program writes: plain, three files, text, fax and packed.

## What opens it

| Program | What it does |
|---|---|
| Image Alchemy (closed) | reads the raw picture through its `.bif` file; writes both files |

This comes from the program's own manual. No open reader was found.

## Documentation

- [Image Alchemy manual](http://tex.imm.uran.ru/alchemy.pdf), Appendix E; also [on archive.org](https://archive.org/details/manualzilla-id-5894277), where the text can be searched
- The manual of version 1.6 is the file `ALCHEMY.DOC` in [this package](https://archive.org/details/msdos_shareware_fb_ALCH16), Appendix E

## Samples

None recorded yet.

## Original software

- [Image Alchemy 1.4](https://archive.org/details/msdos_shareware_fb_ALCHMY14) (March 1991), DOS, shareware; its manual doesn't have the format yet
- [Image Alchemy 1.5.1](https://archive.org/details/msdos_shareware_fb_ALCV151) (December 1991), DOS
- [Image Alchemy 1.6](https://archive.org/details/msdos_shareware_fb_ALCH16) (May 1992), DOS, with its manual and an addendum as text files
- [Image Alchemy 1.10](https://archive.org/details/alchemy.1.10.tar) (1997), Linux; its page says that it works on a modern Linux once the old library `libc.so.5` is installed

None of them was opened for this page. The file is a short text, so test files can be typed by hand.

## Related formats

- [Raw bitmap](../r/raw-bitmap.md): what the file describes
- [BIF (byLight)](../b/bif-bylight.md): another format with the same extension

## Technical specification

From the manual. The file is text. After the first line, each line has a tag and a value. Lines that start with `#` are notes. Numbers can be decimal or, after `0x`, hexadecimal.

| Tag | Meaning |
|---|---|
| `filename` | the file with the pixels; three times for the colours in separate files. The manual's list has them as red, blue, green, but its example as red, green, blue |
| `width`, `height` | size in pixels; one of them can often be left out |
| `planes` | 1 grey, 2 grey with transparency, 3 RGB, 4 RGB with transparency |
| `header` | number of bytes to skip at the start |
| `leftpadding`, `rightpadding` | bytes to skip in each line |
| `order` | order of the colours, such as `rgb` or `bgr` |
| `interleave` | 0 by pixel, 1 by line, 2 by plane |
| `upsidedown` | the lowest line comes first |
| `format` | `ascii`, `group3` or `group4` |
| `bitspersample` | 1, 8 or 16; 8 if left out |
| `bitorder` | `msblsb` (used if left out) or `lsbmsb`, for 1 bit |
| `byteorder` | `motorola` (high byte first; used if left out) or `intel`, for 16 bits |
| `signed` | the values can be negative |
| `faxoptions` | `bitreversal`, for Group 4 |

Some of the manual's examples have a tag `channels` where the list has `planes`.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 1051](https://github.com/Hawkynt/PNGCrushCS/issues/1051)

## Sources

- Date: `ALCHEMY.DOC` of [Image Alchemy 1.6](https://archive.org/details/msdos_shareware_fb_ALCH16), 20 May 1992, describes the format; the manual of [version 1.4](https://archive.org/details/msdos_shareware_fb_ALCHMY14), March 1991, doesn't name it. The ArchiveTeam wiki says that it came with version 1.5
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BIF_(Image_Alchemy)), CC0
- <http://tex.imm.uran.ru/alchemy.pdf>
- <https://archive.org/details/alchemy.1.10.tar>

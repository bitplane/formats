---
id: bif-image-alchemy
name: "BIF (Image Alchemy)"
also_known_as: ["Binary Information File"]
kinds: ["raster"]
extensions: ["bif"]
mime_types: []
platforms: ["DOS", "Windows", "Unix"]
developers: ["Handmade Software"]
first_released: "~1991"
date_basis: "sourced"
registry_ids:
  just_solve: "BIF (Image Alchemy)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples"]
---

# BIF (Image Alchemy)

BIF (Binary Information File) is a text-based file format associated with [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy) v1.5+. A BIF file references and describes the format of a particular [raw bitmap](../r/raw-bitmap.md) file. Assuming the raw bitmap file is also present, a BIF file can be treated as if it were an image file.

## How to recognise it

The first line of the file is `BIF`. The extension is `.bif`.

## Versions and variants

The manual names the `.bif` that a person writes to describe a file, and five kinds of data that the program writes: plain, three files, text, fax and packed.

## What opens it

No open reader for the full picture was found.

## Documentation

- [Image Alchemy manual](http://tex.imm.uran.ru/alchemy.pdf), Appendix E
See [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy) for other versions.

## Samples

None recorded yet.

## Original software

- Image Alchemy; DOS, Linux; converter; the format owner's own
- Image Alchemy 1.10 for Linux and the user manual on archive.org
- The file is a short text description, so test files can be typed by hand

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

- Date: <http://fileformats.archiveteam.org/wiki/BIF_(Image_Alchemy)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BIF_(Image_Alchemy)), CC0
- <http://tex.imm.uran.ru/alchemy.pdf>
- <https://archive.org/details/alchemy.1.10.tar>

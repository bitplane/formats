---
id: logomotion-lgf
name: "LogoMotion graphic"
also_known_as: ["LGF", "Logomotion Graphic File"]
kinds: ["raster", "animation"]
extensions: ["lgf"]
mime_types: []
platforms: ["Windows"]
developers: ["Andrej Blaho", "Ivan Kalaš", "Ľubomír Salanci", "Peter Tomcsányi"]
first_released: "<=2004"
date_basis: "sourced limit: a file on Logotron's site, saved in December 2004"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# LogoMotion graphic

Pictures and animations of LogoMotion, a drawing program from Slovakia that belongs to a Logo for schools.

## How to recognise it

The file starts with `LGF04`, and has `IMZ1` at offset 9.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| LogoMotion (Windows, closed) | the program itself |

The content is compressed with zlib and holds whole Windows bitmaps, so a short script can take the pictures out. That was done for this page.

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/l/lgf.trid.xml), from 78 files

## Samples

- In the archive below, in the folder `Obrazky`
- `card.lgf`, 69 KB, linked from [a guide by Logotron](http://web.archive.org/web/20041216130307/http://www.logo.com/rna/card.htm) for its program Revelation Natural Art. Not opened for this page.

## Original software

- [LogoMotion - Tvorivá Informatika](https://archive.org/details/logo-motion_202308), CD with the pupils' edition at the Internet Archive
- [Logotron](https://www.logotron.co.uk/), the site that TrID's list gives for the format
- [Revelation Natural Art](http://web.archive.org/web/20041212114705/http://www.logo.com/rna/), a paint program sold by Logotron. A demo for 30 days, without printing, saving and help, was offered [behind a form](http://web.archive.org/web/20041211234527/http://www.logo.com:80/downloads/demos/rna.html).

The CD's data files were opened for this page. The programs were not run.

## Related formats

- [BMP](../b/bmp.md): the pictures inside

## Technical specification

Worked out from 13 pictures on the CD, which can be read to the last byte with it. Numbers have four bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 5 | `LGF04` |
| 5 | 4 | 1 |
| 9 | 4 | `IMZ1` |
| 13 | 4 | size of all that follows after this number, so the size of the file less 17 |
| 17 | 4 | size after unpacking |
| 21 | | a zlib stream up to the end of the file |

The unpacked data start with 18 bytes that aren't known; in 12 of the 13 files they are the same. Then come blocks with a name of four letters, a size, and the content:

| Block | Content |
|---|---|
| `FS 1` | the number of pictures, then all pictures |

Each picture starts with the number 4, for its four blocks:

| Block | Size | Content |
|---|---|---|
| `F  1` | 12 | three numbers. The first two look like the x and y of the middle of the picture; the third is 100 in the 13 files |
| `FI 1` | varies | a whole Windows bitmap with 24 bits for each pixel |
| `FM 1` | varies | a whole Windows bitmap of the same size with 1 bit for each pixel, probably the mask |
| `FE 2` | 5 | the bytes 02 FF FF FF 00 in the 13 files |

12 of the 13 files hold one picture, `Kvapka` holds nine. So a file with more than one is an animation.

## Open questions and notes

- The 18 bytes at the start of the unpacked data
- What 0 and 1 mean in the mask
- Whether Revelation Natural Art has a format of its own with the ending `.rna`, as lists of file endings say. Its guide only shows `.lgf`.
- Whether there are files with other versions than 04

## Sources

- Date: [Make a card, a guide by Logotron](http://web.archive.org/web/20041216130307/http://www.logo.com/rna/card.htm)
- [Revelation Natural Art](http://web.archive.org/web/20041212114705/http://www.logo.com/rna/) and [its demo](http://web.archive.org/web/20041211234527/http://www.logo.com:80/downloads/demos/rna.html)
- [LogoMotion](https://archive.org/details/logo-motion_202308), for the files
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/l/lgf.trid.xml)

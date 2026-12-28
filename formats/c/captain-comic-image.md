---
id: captain-comic-image
name: "Captain Comic image"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["ega"]
mime_types: []
platforms: ["DOS"]
developers: ["Michael Denio"]
first_released: "<=1988"
date_basis: "sourced limit: the year of the game"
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

# Captain Comic image

The full-screen pictures of the DOS games The Adventures of Captain Comic and its sequel, such as the title screen. Each is a 320 × 200 EGA screen with 16 colours, packed.

## How to recognise it

The first two bytes are `40 1F` (8,000, the size of one plane). There is no signature. The files are named `sys` and a number, with `.ega`, in the first game, and `frpak` with a number as the extension in the second.

## Versions and variants

None found. Both games use the same layout.

## What opens it

| Program | What it does |
|---|---|
| Camoto | reads and writes |
| Wombat | reads the first game's graphics |

This comes from ModdingWiki's lists of tools. No files have been opened to test it.

## Documentation

- [ModdingWiki: Captain Comic Image Format](https://moddingwiki.shikadi.net/wiki/Captain_Comic_Image_Format): the whole layout, worked out by Malvineous

## Samples

- [The Adventures of Captain Comic](https://archive.org/details/adventures-of-captain-comic): `SYS000.EGA` to `SYS004.EGA` of 1 May 1988 in `Captain Comic.zip` (not opened)

## Original software

- [The Adventures of Captain Comic](https://archive.org/details/adventures-of-captain-comic), Michael Denio, 1988, for DOS
- [The Adventures of Captain Comic, another copy](https://archive.org/details/msdos_The_Adventures_of_Captain_Comic_1988), 1988
- [Captain Comic II](https://archive.org/details/000718-CaptainComic2), 1990, a disk of the sequel. Whether it has pictures of this kind was not checked

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of one unpacked plane, little-endian; always 8,000 |
| 2 | | packed data, to the end of the file |

The data is a chain of runs. A byte from 0 to 127 means: copy that many of the bytes that follow. A byte from 128 up means: repeat the next byte, as many times as the value minus 128.

Unpacked, there are 32,000 bytes: four planes of 8,000, in the order blue, green, red, intensity. Each plane has 200 rows of 40 bytes, one bit per pixel. Together the four bits pick one of the 16 standard EGA colours. The file holds no palette.

A run may not cross from one plane into the next. A program that writes these files has to split a run there, or the game loses the bytes past the border.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Captain Comic](https://en.wikipedia.org/wiki/Captain_Comic) (1988, the first game)
- [ModdingWiki: Captain Comic Image Format](https://moddingwiki.shikadi.net/wiki/Captain_Comic_Image_Format)
- [ModdingWiki: Captain Comic](https://moddingwiki.shikadi.net/wiki/Captain_Comic) and [Captain Comic II](https://moddingwiki.shikadi.net/wiki/Captain_Comic_II): file names and tools

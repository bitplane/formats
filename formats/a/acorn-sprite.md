---
id: acorn-sprite
name: "Acorn Sprite"
also_known_as: ["RISC OS Sprite"]
kinds: ["raster"]
extensions: ["acorn"]
mime_types: []
platforms: ["Acorn Archimedes", "RISC OS"]
developers: ["Acorn Computers"]
first_released: "~1987"
date_basis: "sourced"
registry_ids:
  just_solve: "Acorn Sprite"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["acornSprite"]
opened_by: "open tool"
status: researched
needs: []
---

# Acorn Sprite

Acorn Sprite (also known as RISC OS Sprite) files are the native format for graphics on RISC OS systems. Traditionally, sprites were used to store all kinds of images. Since they support colour depths up to 32 bits per pixel it is possible to use this format to record photorealistic images (for example, from digital cameras) in this format, but improved support for compressed image formats ([JPEG](../j/jpeg.md), [PNG](../p/png.md)) in RISC OS means that sprites are typically used to hold images for application icons and screen dumps.

## How to recognise it

On RISC OS, Sprite files have a [file type](https://fileformats.archiveteam.org/wiki/RISC_OS_filetype) of `ff9` (Sprite).

On other platforms, at least some applications use the filename extension .acorn, though it does not appear to be very common.

Names other tools give it: `deark: rosprite`, `GLS_BINARY_LSB_FIRST`, `GLS_BINARY_MSB_FIRST`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Old | about 1987 | Up to 8 bits per pixel. The size and shape of pixels come from the number of a screen mode | [Acorn page at 4corn](https://www.4corn.co.uk/articles/websites/www95/acorn/library/ref/sprite.html) |
| New | not found | The mode number is replaced by a type and a resolution; adds 16 and 32 bits per pixel and CMYK | [16/32 bit sprite format](http://www.wss.co.uk/pinknoise/Docs/Arc/Sprites/32bit.html) |
| With alpha channel | not found | Added in a later RISC OS | [Wikipedia: History of RISC OS](https://en.wikipedia.org/wiki/History_of_RISC_OS) |

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: the old kind well, the new kind mostly and "not well-tested" |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Spritefile](http://www.boddie.org.uk/david/Projects/Python/Spritefile/) - a Python module for reading and writing Sprite files
- [LibROSprite](http://www.netsurf-browser.org/projects/librosprite/)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (may require .acorn file extension)
- [deark](https://entropymine.com/deark/)
- [SPRtools](https://armclub.org.uk/free/)

## Documentation

- [Format Of Sprite](https://www.riscosopen.org/wiki/documentation/show/Format%20Of%20Sprite)
- [Sprite file format](https://www.4corn.co.uk/articles/websites/www95/acorn/library/ref/sprite.html)
- [RISC OS Sprite Formats compiled by Gerald J Holdsworth](https://www.geraldholdsworth.co.uk/index.php?document=RISC_OS_Sprite_formats)
- [Documentation on Acorn Computers](http://www.wss.co.uk/pinknoise/Docs/index.html) → [16/32 bit sprite format](http://www.wss.co.uk/pinknoise/Docs/Arc/Sprites/32bit.html)
- [Screen Modes](https://www.riscosopen.org/wiki/documentation/show/Screen%20Modes)

## Samples

- [RISC OS Icons](http://www.dave-edwards.com/riscos/icons/)
- [Arcade BBS: Sprite Picture files](http://www.arcade-bbs.net/filepages/file77.htm) (These files may use [Spark](https://fileformats.archiveteam.org/wiki/Spark), [ZIP](https://fileformats.archiveteam.org/wiki/ZIP), or other archive formats.)
- APDL DTP [CD1](https://archive.org/details/cdrom-riscos-apdl-dtp1), [CD2](https://archive.org/details/cdrom-riscos-apdl-dtp2), [CD3](https://archive.org/details/cdrom-riscos-apdl-dtp3)
- [ArtWorks ClipArt CD1](https://archive.org/details/cdrom-riscos-clipart)
- [dexvert samples: acornSprite](https://sembiance.com/fileFormatSamples/image/acornSprite/)

## Original software

None recorded yet.

## Related formats

- [Acorn Draw](../a/acorn-draw.md): drawings can hold sprites

## Technical specification

From the documents listed above. Numbers are little-endian, 4 bytes unless noted.

- 12-byte file header: number of sprites, offset of the first one, offset of the end. The offsets are 4 too large, because a word that exists only in memory is left out of the file.
- Each sprite: length, name (12 bytes, padded with zeros), width in words minus 1, height minus 1, first and last bit used in a row, offset of the picture, offset of the mask, mode
- then a palette, if there is one: two colours per entry, for flashing
- then the picture, uncompressed, and a mask if its offset differs from the picture's

All offsets in a sprite count from its own start. The width in pixels comes from the row: (width in words × 32 - first bit - (31 - last bit)) / bits per pixel. The lowest bits of a byte are the left pixel, and the top row comes first. The palette starts at byte 44 and ends where the picture starts. An entry has 8 bytes: an unused byte, red, green, blue, and the same again for the second colour. In an old mask each pixel has as many bits as in the picture, and 0 is clear. In the new kind it has 1 bit, or 8 bits of transparency if bit 31 of the mode is set, and its rows are filled up to 4 bytes. ([deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/rosprite.c))

In the new kind, the mode word has bit 0 set, the resolution in bits 1 to 13 and 14 to 26, and the type in bits 27 to 31: 1 to 4 for 1, 2, 4 and 8 bits per pixel, 5 for 16, 6 for 32 and 7 for CMYK. 16-bit pixels hold red in the lowest five bits, then green, then blue.

## Open questions and notes

- The two documents disagree on the height field: one says it is the number of rows, the other the number minus 1. deark adds 1.

## Sources

- Date: <https://en.wikipedia.org/wiki/History_of_RISC_OS>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Acorn_Sprite), CC0
- [deark: `modules/rosprite.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/rosprite.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 28
- [Sprite file format, copy of Acorn's page at 4corn](https://www.4corn.co.uk/articles/websites/www95/acorn/library/ref/sprite.html)
- [The new 16/32 bit sprite format](http://www.wss.co.uk/pinknoise/Docs/Arc/Sprites/32bit.html)

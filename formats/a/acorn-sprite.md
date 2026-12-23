---
id: acorn-sprite
name: "Acorn Sprite"
also_known_as: []
kinds: ["raster"]
extensions: ["acorn"]
mime_types: []
platforms: ["Acorn"]
developers: []
first_released: "~1987"
date_basis: "sourced"
registry_ids:
  just_solve: "Acorn Sprite"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["acornSprite"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# Acorn Sprite

Acorn Sprite (also known as RISC OS Sprite) files are the native format for graphics on RISC OS systems. Traditionally, sprites were used to store all kinds of images. Since they support colour depths up to 32 bits per pixel it is possible to use this format to record photorealistic images (for example, from digital cameras) in this format, but improved support for compressed image formats ([JPEG](../j/jpeg.md), [PNG](../p/png.md)) in RISC OS means that sprites are typically used to hold images for application icons and screen dumps.

## How to recognise it

On RISC OS, Sprite files have a [file type](https://fileformats.archiveteam.org/wiki/RISC_OS_filetype) of `ff9` (Sprite).

On other platforms, at least some applications use the filename extension .acorn, though it does not appear to be very common.

Names other tools give it: `deark: rosprite`, `GLS_BINARY_LSB_FIRST`, `GLS_BINARY_MSB_FIRST`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: the old kind well, the new kind mostly and "not well-tested" |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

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

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

A Sprite file consists of a 12-byte header, possibly followed by some extension data, followed by a sequence of images. Each image object begins with a 4-byte integer indicating its size.

The 4-byte integer at offset 0 is the number of images in the file.

The 4-byte integer at offset 4 is the offset of the first image, plus 4. It is usually 16, meaning 12.

The 4-byte integer at offset 8 is the file size, plus 4.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/History_of_RISC_OS>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Acorn_Sprite), CC0
- [deark: `modules/rosprite.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/rosprite.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 28

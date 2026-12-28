---
id: lumena-pix-bpx
name: "Lumena PIX/BPX"
also_known_as: []
kinds: ["raster"]
extensions: ["pix", "bpx"]
mime_types: []
platforms: ["DOS"]
developers: ["Time Arts"]
first_released: "<=1984"
date_basis: "sourced limit: the manual for the Mindset computer"
registry_ids:
  just_solve: "Lumena PIX/BPX"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# Lumena PIX/BPX

The full-picture formats of Lumena, a paint program for DOS by Time Arts. They are based on [TGA](../t/tga.md). PIX is also called Lumena/16 or Time Arts Picture Format. BPX, for larger pictures, is also called Lumena/32 or Time Arts Big Picture Format. [Lumena CEL](../l/lumena-cel.md) is a different format.

## How to recognise it

There is no signature at the start. In the older layout, byte 18 is `8E`, and the comment further on usually reads "Time Arts Lumena file." Newer `.pix` files are TGA 2.0 files.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Older layout | not found | Its own 18-byte header and a second "descriptor" header | [LUMENA.TXT](https://web.archive.org/web/20181114055656/http://www.fileformat.info/format/lumena/spec/23431e80921549a09268cd1132db4e41/view.htm) |
| Lumena/Vista 3.4 | not found | `.pix` files now follow TGA 2.0. `.bpx` files keep the older layout | [LUMENA.TXT](https://web.archive.org/web/20181114055656/http://www.fileformat.info/format/lumena/spec/23431e80921549a09268cd1132db4e41/view.htm) |

## What opens it

No reader that names this format was found. Since `.pix` files from version 3.4 on are said to be TGA 2.0 files, TGA readers may open them, but nobody is known to have tried. The ArchiveTeam wiki lists XnView, "as TGA", also untested.

## Documentation

- [LUMENA.TXT](https://web.archive.org/web/20181114055656/http://www.fileformat.info/format/lumena/spec/23431e80921549a09268cd1132db4e41/view.htm) (archived copy): Time Arts' own notes
- [Lumena Paint](https://www.fileformat.info/format/lumena/egff.htm) in the Encyclopedia of Graphics File Formats
- [Lumena User's Manual for the Mindset](https://archive.org/details/bitsavers_mindset100nual1984_7288516), Time Arts, 1984. Page 4-21 says that pictures are saved with the extension `.PIX` and colour maps with `.MAP`, which the program adds itself. It doesn't describe the bytes, so they may differ from those of the later program for the PC
- [LUMENA.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FLUMENA%2FLUMENA.TXT), the same notes on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

None recorded yet.

## Original software

- [Lumena 1.x on WinWorld](https://winworldpc.com/product/lumena/1x): version 1.06 for the Tandy 2000, from 1985. It is not known whether this version writes these files.

## Related formats

- [TGA](../t/tga.md): the format it is based on
- [Lumena CEL](../l/lumena-cel.md): cut-outs from the same program

## Technical specification

The older layout, little-endian:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | size of the descriptor |
| 1 | 1 | 1 if there is a small preview |
| 2 | 1 | 2 = plain, `0A` = run lengths as in TGA, `8E` = an old compression |
| 3 | 2 + 2 | width and height of the preview |
| 7 | 1 | bits per pixel of the preview |
| 8 | 2 + 2 | position, from the bottom left |
| 12 | 2 + 2 | width and height |
| 16 | 1 | bits per pixel: 16 or 32 |
| 17 | 1 | how many of those are alpha bits |
| 18 | 54 or 62 | descriptor: `8E`, masks for red, green and blue, pixel shape, background colour, 40 bytes of comment |

The masks and the background colour take two bytes each in 16-bit files and four in 32-bit files. Then come the preview, if any, and the picture. 16-bit pixels have five bits per colour and one overlay bit.

## Open questions and notes

- The two sources disagree on which files have a preview. The Encyclopedia of Graphics File Formats says 32-bit files never do. Time Arts' text shows a 32-bit `.pix` with one, and says that `.bpx` files never do.
- The old `8E` compression is not described in either.

## Sources

- Date: [Lumena User's Manual for the Mindset](https://archive.org/details/bitsavers_mindset100nual1984_7288516), 1984
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Lumena_PIX/BPX), CC0
- [LUMENA.TXT, archived copy](https://web.archive.org/web/20181114055656/http://www.fileformat.info/format/lumena/spec/23431e80921549a09268cd1132db4e41/view.htm)
- <https://www.fileformat.info/format/lumena/egff.htm>
- <https://winworldpc.com/product/lumena/1x>

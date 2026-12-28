---
id: msp-microsoft-paint
name: "MSP (Microsoft Paint)"
also_known_as: []
kinds: ["raster"]
extensions: ["msp"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "MSP (Microsoft Paint)"
  pronom: ["x-fmt/214", "fmt/912"]
  wikidata: []
  loc: []
  dexvert: ["msp"]
opened_by: "library"
status: researched
needs: []
---

# MSP (Microsoft Paint)

Black-and-white pictures from Paint in Windows 1 and 2. Windows 3 replaced it with [BMP](../b/bmp.md).

## How to recognise it

Version 1 files begin with signature bytes `44 61 6E 4D`.

Version 2 files begin with signature bytes `4C 69 6E 53`.

Names other tools give it: `Microsoft Paint bitmap`, `Microsoft Paint :msp:`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Version 1, [x-fmt/214](https://pronom.nationalarchives.gov.uk/x-fmt/214) | 1985 (Windows 1) | Pixels are not packed | [EGFF](https://www.fileformat.info/format/mspaint/egff.htm) |
| Version 2, [fmt/912](https://pronom.nationalarchives.gov.uk/fmt/912) | not found | Every row is packed with run lengths | [EGFF](https://www.fileformat.info/format/mspaint/egff.htm) |

## What opens it

| Program | What it does |
|---|---|
| Microsoft Paint | the original program; the one in Windows 3.1 could still read the files |
| Pillow | reads versions 1 and 2, writes version 1 |
| deark, FFmpeg, RECOIL | decode the picture |
| XnView | named in its format list, depth unknown |
| HiJaak Express, pv | old programs that dexvert uses to convert the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Microsoft Paint File Format Summary](https://www.fileformat.info/format/mspaint/egff.htm), from the Encyclopedia of Graphics File Formats

## Samples

- <http://www.fileformat.info/format/mspaint/sample/index.htm> ([archived copy](https://web.archive.org/web/20071026141014/http://www.fileformat.info:80/format/mspaint/sample/index.htm))
- [MSP1.ZIP](http://cd.textfiles.com/carousel344/024/MSP1.ZIP)
- [dexvert samples: msp](https://sembiance.com/fileFormatSamples/image/msp/)
- [VENUS.MSP](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FMICPAINT%2FVENUS.MSP), [MARBLES.MSP](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FMICPAINT%2FMARBLES.MSP), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

- [BMP](../b/bmp.md): the format that took its place

## Technical specification

Little-endian, two bytes per number. The header has 32 bytes:

| Offset | Meaning |
|---|---|
| 0 | `DanM` (version 1) or `LinS` (version 2) |
| 4, 6 | width and height |
| 8, 10 | shape of the pixels on the screen |
| 12, 14 | shape of the pixels on the printer |
| 16, 18 | size of the printer's page |
| 24 | checksum: the first twelve numbers combined with XOR |

One bit is one pixel, and 1 is white. In version 1 the rows follow the header.

Rows go from top to bottom and are filled up to whole bytes, with the highest bit on the left.

In version 2 a list with the length of each packed row comes first, 2 bytes for each, starting at byte 32. The packed rows follow one another without gaps. In a row, a zero byte is followed by a count and a value to repeat. Any other byte is the number of plain bytes that follow. Nothing is added to the counts ([deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/msp.c)).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Microsoft_Paint>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MSP_(Microsoft_Paint)), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (decoder source; formats.xml entry)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 494
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 278
- [dexvert: `src/format/image/msp.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/msp.js)
- [Microsoft Paint File Format Summary](https://www.fileformat.info/format/mspaint/egff.htm)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996

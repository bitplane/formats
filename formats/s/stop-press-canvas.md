---
id: stop-press-canvas
name: "Stop Press Canvas"
also_known_as: []
kinds: ["raster"]
extensions: ["spc"]
mime_types: []
platforms: ["Amstrad PCW"]
developers: []
first_released: "~1987"
date_basis: "estimate, with a sourced limit of <=1996"
registry_ids:
  just_solve: "Stop Press Canvas"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "original software", "samples"]
---

# Stop Press Canvas

Stop Press Canvas (extension .spc) is an uncompressed fixed-size monochrome raster image format, originally associated with the Stop Press graphics package for Amstrad PCW computers.

## How to recognise it

No signature. The layout below gives a length of 23,040 bytes.

## Versions and variants

Only one version is known.

## What opens it

| Program | What it does |
|---|---|
| SPC2BMP by John Elliott, for CP/M and DOS | turns the files into BMP; it is in [SP2BMSEA.COM](https://www.seasip.info/Cpm/software/sp2bmsea.com), and the ArchiveTeam wiki quotes its source |
| [MakeSPC](https://github.com/OliWright/MakeSPC), a Python script | writes only: turns a picture of any size into an SPC file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ArchiveTeam wiki, Stop Press Canvas](http://fileformats.archiveteam.org/wiki/Stop_Press_Canvas): size and order of the bytes, quoted from SPC2BMP's source of August 1996
- [`makespc.py`](https://github.com/OliWright/MakeSPC/blob/ddcc5b60de3bdb244b25da0d1a459b4b071ab278/makespc.py): writes the 23,040 bytes in their order
- [Video memory of the PCW](https://github.com/Zigazou/amstrad-pcw-technical-info/blob/f92262676b32ce6bcf66fd029b4cc2e7f2948121/video-memory/README.md): how the computer keeps its screen, which is the same order

## Samples

- The source of the [Z80 programs of the Joyce emulator](https://www.seasip.info/Unix/Joyce/joyce-z80-2.1.10.tar.gz) has a file `joyce.spc`, says the ArchiveTeam wiki. It wasn't opened.

## Original software

- Stop Press, the page layout program these pictures belong to. One search on archive.org found no copy.

## Related formats

None known.

## Technical specification

There is no header. The file is a copy of the PCW's screen memory: 720 × 256 pixels, 1 bit each, 23,040 bytes, not packed. The pixels are about twice as high as they are wide.

The picture is stored in 32 bands of 720 bytes, from top to bottom. A band is 8 rows high. It holds 90 cells from left to right, and a cell is 8 bytes: one for each row, from top to bottom, 8 pixels wide. So byte 0 is the left end of the first row, byte 1 is below it, and byte 8 is to the right of byte 0.

The highest bit of a byte is the pixel on the left. A bit that is 1 is a lit (white) pixel: MakeSPC sets it for every pixel that isn't black.

## Open questions and notes

- The files have no mark of their own, so only the size and the ending tell what they are.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Stop_Press_Canvas>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Stop_Press_Canvas), CC0
- <https://github.com/OliWright/MakeSPC>
- [`makespc.py`](https://github.com/OliWright/MakeSPC/blob/ddcc5b60de3bdb244b25da0d1a459b4b071ab278/makespc.py)
- [Video memory of the PCW](https://github.com/Zigazou/amstrad-pcw-technical-info/blob/f92262676b32ce6bcf66fd029b4cc2e7f2948121/video-memory/README.md)

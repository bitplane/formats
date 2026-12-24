---
id: dr-halo-pic
name: "Dr. Halo PIC"
also_known_as: []
kinds: ["raster"]
extensions: ["pic"]
mime_types: []
platforms: ["DOS"]
developers: ["Media Cybernetics"]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "Dr. Halo PIC"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Dr. Halo PIC

Dr. Halo (including Dr. Halo Plus and Dr. Genius) is a line of raster image editing software for DOS, developed by Media Cybernetics.

Its main native file format is .PIC. Sometimes, a PIC file has a companion .PAL file. This article is about PIC format, and the software in general. There are separate articles for some formats:
- [Dr. Halo CUT](../d/dr-halo-cut.md)
- [Dr. Halo PAL](https://fileformats.archiveteam.org/wiki/Dr._Halo_PAL)

PIC format does not seem to be as well known as CUT. A reference to "Dr. Halo format" most likely means CUT, not PIC.

## How to recognise it

PIC files start with ASCII "`AH`", and the byte at offset 6 is `0x02`.

## Versions and variants

The header names the graphics card and mode the picture was made for; the layout of the pixels depends on it. See the tables below.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: only some cards and modes, see below |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Dr. Halo](https://en.wikipedia.org/wiki/Dr._Halo)
- [Dr. Halo User's Guide (v1.23)](https://archive.org/details/DrHALOUsersGuideVersion1231984)

## Samples

- [1169.ZIP](http://cd.textfiles.com/librisbritannia/GRAPHICS/CLIPDRHA/1169.ZIP)
- <http://cd.textfiles.com/bthevhell/200/150/> → screen*.pic (NSFW)
- [dexvert samples: drHalo](https://sembiance.com/fileFormatSamples/image/drHalo/)

## Original software

- [Dr. Halo II](https://winworldpc.com/product/dr-halo/ii) and [Dr. Halo III](https://winworldpc.com/product/dr-halo/iii) at WinWorld; DOS; write the format
- [Dr. Halo III 3.0](https://archive.org/details/Dr.HaloIII3.0KyeOEM) on archive.org

## Related formats

- [Dr. Halo CUT](../d/dr-halo-cut.md): cut-out pictures from the same program

## Technical specification

What the ArchiveTeam wiki says:

### Discussion

PIC is highly "device dependent". A PIC file contains identifiers for the relevant graphics hardware and mode, and a compressed copy of raw video memory.

Some editions of Dr. Halo support several dozen video cards, each with a handful of graphics modes, so supporting the entire format would be quite difficult. But it is realistic to support files that use the standard CGA/EGA/VGA modes.

### Format details

[Some of this information is based on reverse engineering, and may be incorrect. Written for the fileformats.archiveteam.org wiki.]

A PIC file consists of a header segment, followed by the compressed image data. Byte order is little-endian.

#### Header structure

| Value | Description | Implied header size |
|---|---|---|
| 0x01 | CGA | 16 |
| 0x07 | Hercules | 10 |
| 0x15 | EGA (4-plane modes) | 12 |
| 0x3c | VGA (1-plane modes) | 16 |
| 0x47 | VGA (4-plane modes) | 12 |

The size of the header depends on the graphics card (the first column is the board ID). Offset 8 has 2 unknown bytes, and offset 10 has the graphics mode (2 bytes), which is not always present.

Some of the known modes are listed below.

| Board ID | Mode | Description |
|---|---|---|
| 0x01 | 0x00 | 320x200 4-color |
| 0x01 | 0x01 | 640x200 2-color |
| 0x07 | n/a | 720x348 2-color |
| 0x15 | 0x02 | 320x200 16-color |
| 0x15 | 0x03 | 640x200 16-color |
| 0x15 | 0x04 | 640x350 16-color |
| 0x15 | 0x05 | 640x800 16-color |
| 0x3c | 0x00 | 320x200 4-color |
| 0x3c | 0x01 | 640x200 2-color |
| 0x3c | 0x02 | 640x480 2-color |
| 0x3c | 0x03 | 320x200 256-color |
| 0x47 | 0x04 | 320x200 16-color |
| 0x47 | 0x05 | 640x200 16-color |
| 0x47 | 0x06 | 640x350 16-color |
| 0x47 | 0x07 | 640x480 16-color |


For 4-color CGA-like modes:

| Offset | Length | Description |  |
|---|---|---|---|
| 12 | 1 | 0x10 bit: One of the palette selector bits. |  Low 4 bits: Color of palette entry 0, from the standard 16-color PC/CGA palette. |
| 13 | 1 | Unknown |  |
| 14 | 1 | 0x01 bit: One of the palette selector bits. |  |
| 15 | 1 | Unknown |  |

#### Compression scheme

Compression is byte-oriented. The "next multiple of 512 bytes" instructions refer to the absolute file position.

To decompress, read a byte (N), follow the instructions below, repeat.

| Code byte (N) | Instructions |
|---|---|
| N = 0 | End of plane. If there are more planes, seek to the next multiple of 512 bytes. |
| 1 ≤ N ≤ 127 | Emit the next N bytes literally. |
| N = 128 | End of block: Seek to the next multiple of 512 bytes. |
| N ≥ 129 | Emit the next byte N−128 times. |

Rows go from top to bottom, with these exceptions, from [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/drhalo.c):

- CGA modes, and the first two modes of card 0x3c: the even rows come first, and the odd rows start at byte 8,192 of the unpacked data. A row has 80 bytes.
- Hercules: rows 0, 4, 8 and so on come first, then rows 1, 5, 9 from byte 8,192, rows 2, 6, 10 from 16,384, and rows 3, 7, 11 from 24,576. A row has 90 bytes.
- 4-plane modes: the plane with the lowest bit comes first. The 16 colours are the standard ones, unless there is a .PAL file; its layout is on the page about [CUT](../d/dr-halo-cut.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Dr._Halo_PIC>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Dr._Halo_PIC), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Dr._Halo_PIC)

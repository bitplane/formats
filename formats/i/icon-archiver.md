---
id: icon-archiver
name: "Icon Archiver archive"
also_known_as: []
kinds: ["icon or cursor", "document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Alessandro Levi Montalcini"]
first_released: "<=1997"
date_basis: "sourced limit: [Macintosh Repository](https://www.macintoshrepository.org/24492-icon-archiver)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "second reader"]
---

# Icon Archiver archive

Collection file of Icon Archiver, a shareware program for the Macintosh that searches disks for icons and keeps thousands of them in one file. An entry holds all sizes and depths of one icon together with its name, packed as one piece.

## How to recognise it

- The file starts with the eight letters `QBSEPACK`.
- The two bytes at offset 10, high byte first, are 1 for files of Icon Archiver 2 and 2 for files of Icon Archiver 4.
- Files with version 2 have the letters `IAUB` at offset 64.

## Versions and variants

| Version | Written by | Packing | Kinds of icons |
|---|---|---|---|
| 1 | Icon Archiver 2 | PackBits | 32×32 and 16×16 with 1, 4 or 8 bits per pixel |
| 2 | Icon Archiver 4 | zlib | the same, and 32-bit colour, 8-bit masks and 48×48 icons |

The maker's announcement of version 4.0 says that the file format was changed to make archives smaller. Which of the two forms Icon Archiver 3 wrote is not stated in the sources.

## What opens it

| Program | What it does |
|---|---|
| [icon_dearchiver](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/icon_dearchiver.cc) (C++, part of resource_dasm) | Writes each icon of an archive to an `.icns` file. |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [icon_dearchiver.cc](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/icon_dearchiver.cc) describes the layout. Its author marks many header fields as unknown.
- [Text of the announcement of version 4.0](https://www.applefritter.com/node/17186), kept on Applefritter.

## Samples

None recorded yet.

## Original software

- Icon Archiver [2.0, 2.1 and other versions](https://www.macintoshrepository.org/24492-icon-archiver) and [4.0](https://www.macintoshrepository.org/28458-icon-archiver-4-0), listed at the Macintosh Repository.

## Related formats

- [ICNS](../i/icns.md) uses the same names for the kinds of icons, but packs 32-bit pixels channel by channel.
- [Icon Manager icon archive](../i/icon-manager-icon-archive.md) and [Apple IIGS icon archive](../a/apple-iigs-icon-archive.md) are collection files of other programs.

## Technical specification

All numbers have the high byte first. Names and comments are in Mac Roman.

**File header, 64 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `QBSEPACK` |
| 8 | 2 | Unknown |
| 10 | 2 | Version, 1 or 2 |
| 12 | 4 | Number of icons |
| 16 | 32 | Unknown |
| 48 | 8 | Seems to be a date. A remark in the reader names the corners of the window at the same place (top, left, bottom, right, two bytes each), so one of the two must be wrong or meant for another version |
| 56 | 8 | Unknown |

**Version 2 only, from offset 64**

| Offset | Size | Meaning |
|---|---|---|
| 64 | 4 | `IAUB` |
| 68 | 57 | Unknown |
| 125 | 1 | Whether copyright and comment are locked |
| 126 | 2 | Unknown |
| 128 | 64 | Copyright: length byte, then up to 63 characters |
| 192 | 256 | Comment: length byte, then up to 255 characters |
| 448 | 640 | Unknown |

**Start of the icons.** In version 1 the first icon starts at 64 + 4 × number of icons, in version 2 at 1088 + 4 × number of icons. The four bytes per icon that are skipped here are zero in the files the reader's author looked at.

**Icon.** Each icon starts with the length of its whole record, this field included. The next icon follows directly.

| Size | Meaning |
|---|---|
| 4 | Length of the record |
| 2 | Seems to be 0 |
| 2 | A length that goes with the size of the record |
| 2 | Whether the icon was selected in the window |
| 2 | A length that goes with the size of the record |
| 2 | Length of the picture data after unpacking |

*Version 2* goes on with two bytes of flags for the kinds of icons that are there, two unknown bytes, the name (length byte, characters, zero byte) and one zlib stream up to the end of the record. The unpacked data holds the pictures that have their flag set, in this order:

| Order | Kind | Flag bit | Bytes | Content |
|---|---|---|---|---|
| 1 | `ICN#` | 5 | 256 | 32×32, 1 bit, then the mask |
| 2 | `icl4` | 6 | 512 | 32×32, 4 bits |
| 3 | `icl8` | 7 | 1024 | 32×32, 8 bits |
| 4 | `il32` | 8 | 4096 | 32×32, four bytes per pixel |
| 5 | `l8mk` | 9 | 1024 | 32×32, 8-bit mask |
| 6 | `ics#` | 0 | 64 | 16×16, 1 bit, then the mask |
| 7 | `ics4` | 1 | 128 | 16×16, 4 bits |
| 8 | `ics8` | 2 | 256 | 16×16, 8 bits |
| 9 | `is32` | 3 | 1024 | 16×16, four bytes per pixel |
| 10 | `s8mk` | 4 | 256 | 16×16, 8-bit mask |
| 11 | `ich#` | 10 | 576 | 48×48, 1 bit, then the mask |
| 12 | `ich4` | 11 | 1152 | 48×48, 4 bits |
| 13 | `ich8` | 12 | 2304 | 48×48, 8 bits |
| 14 | `ih32` | 13 | 9216 | 48×48, four bytes per pixel |
| 15 | `h8mk` | 14 | 2304 | 48×48, 8-bit mask |

Bit 0 is the lowest bit. The four bytes of a 32-bit pixel are alpha, red, green, blue.

*Version 1* goes on with six numbers of two bytes for `ICN#`, `icl4`, `icl8`, `ics#`, `ics4` and `ics8`. Zero means that the kind is missing. Any other number is the place of the picture in the unpacked data, but too large by the length of the name plus 17. Then come the name (length byte and characters) and one PackBits stream up to the end of the record. PackBits: a head byte 0 to 127 is followed by that number plus one bytes as they are; a head byte 129 to 255 means that the next byte is repeated 257 minus that number times; 128 does nothing. The stream ends when the unpacked length is reached.

## Open questions and notes

- The file holds no palette. The reader copies the 4- and 8-bit icons unchanged into `.icns` files, which have none either.
- A search of GitHub by the name of the program found no second reader. The code search was not used.
- Still to find: Macintosh file type and creator
- Still to find: meaning of the unknown header bytes

## Sources

- [icon_dearchiver.cc](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/icon_dearchiver.cc)
- [Text of the announcement of version 4.0](https://www.applefritter.com/node/17186)

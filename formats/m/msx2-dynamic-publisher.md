---
id: msx2-dynamic-publisher
name: "MSX2 Dynamic Publisher (stamp, screen, font)"
also_known_as: []
kinds: ["raster"]
extensions: ["stp", "pct", "fnt", "pap"]
mime_types: []
platforms: ["MSX2"]
developers: ["Radarsoft"]
first_released: "1987"
date_basis: "sourced; the year printed on the box"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dynamicPublisherScreen", "dynamicPublisherStamp"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# MSX2 Dynamic Publisher (stamp, screen, font)

Black-and-white pages, pictures and fonts from Dynamic Publisher, a page design program for MSX2 computers by the Dutch company Radarsoft.

## How to recognise it

| Extension | Begins with | What it is |
|---|---|---|
| `.pct` | `DYNAMIC PUBLISHER SCREEN` | page of 512×704 pixels |
| `.pap` | `Dynamic Publisher Screen` | page |
| `.fnt` | `DYNAMIC PUBLISHER FONT` or `Dynamic Publisher Font II` | font |
| `.stp` | width and height, or `Dynamic Publisher Stamp` | small picture |

The names in small letters are probably from a later version.

RECOIL also accepts files where `E U R O` stands in place of `DYNAMIC`.

Names other tools give it: `Dynamic Publisher Picture/Screen`, `Dynamic Publisher screen`, `Dynamic Publisher Stamp`.

## Versions and variants

No list of versions was found. Some discs say 1988, but the box and the program say 1987.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes pages (`.pct`), the older fonts, and stamps without a signature |
| [MSX Sketch Tools](https://github.com/MarMSX/Sketch) (Java, GPL-3.0) | reads and converts `.pct`, `.fnt` and `.stp`, by [its README](https://github.com/MarMSX/Sketch/blob/5cf5b6929f6f2a19ba6666ae8133c2280ca9cd57/README.md) |
| MSX Viewer | names the formats on its website |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Dynamic Publisher Screen (.PCT)](https://marmsx.msxall.com/projetos/sketch/pct_en.php), by MarMSX: the header and the packing, with an example.
- [Dynamic Publisher Font (.FNT)](https://marmsx.msxall.com/projetos/sketch/fnt_en.php): where the sizes of the characters are.
- [Dynamic Publisher Shape (.STP)](https://marmsx.msxall.com/projetos/sketch/stp_en.php): stamps without a signature.
- [MSX graphic editors and their formats](https://marmsx.msxall.com/projetos/sketch/formats.php): an overview.

## Samples

- [dexvert samples: dynamicPublisherScreen](https://sembiance.com/fileFormatSamples/image/dynamicPublisherScreen/)
- [dexvert samples: dynamicPublisherStamp](https://sembiance.com/fileFormatSamples/image/dynamicPublisherStamp/)

## Original software

- [Dynamic Publisher at Generation MSX](https://www.generation-msx.nl/software/radarsoft/dynamic-publisher/2585/): facts about the program, no download

## Related formats

- [Dynamic Publisher document](../d/dynamic-publisher-document.md): the program's documents and texts
- [MSX2 GL / SH](../m/msx2-gl-sh.md): stamps have the layout of its screen 6 kind

## Technical specification

From MarMSX's pages and RECOIL's source, which agree. The kinds with names in small letters aren't described by either.

### Pages (`.pct`)

The header has 384 bytes and begins with `DYNAMIC PUBLISHER SCREEN`; the meaning of the rest isn't given. Then come 704 rows of 64 packed bytes, 512 × 704 pixels.

| First byte | What follows | Result |
|---|---|---|
| 0 to 127 | that number + 1 bytes | these bytes |
| 128 to 255 | one byte | the byte, repeated (number − 128) + 1 times |

According to MarMSX a run always stops at the end of a row.

Each byte holds 8 pixels, but its halves are swapped: the low half is on the left, and inside each half the highest bit is on the left. `C8` gives the pixels 1000 1100. 1 is black and 0 is white.

### Fonts (`.fnt`)

| Offset | Size | Meaning |
|---|---|---|
| 0 | | `DYNAMIC PUBLISHER FONT` |
| 128 | 1 | height of all characters |
| 256 | 256 | the width of each character |
| 512 | | a packed picture of 512 × 160 pixels, stored like a page |

The picture has 8 rows of 32 characters, each in a field of 16 × 20 pixels. The order follows the character code, from 0.

### Stamps (`.stp`)

Two bytes for the width, two for the height, low byte first, and then two bits per pixel, the leftmost pixel in the highest bits. The rows follow each other without a gap, even in the middle of a byte. 0 is white and 1 is black. MarMSX says that only the lower bit of each pair is used; RECOIL shows 2 and 3 as black too.

This is the same layout as in [pieces of screen 6](../m/msx2-gl-sh.md).

## Open questions and notes

None recorded yet.

## Sources

- [recoil: `recoil.fu` line 8089](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8089)
- [MSX Sketch Tools: README](https://github.com/MarMSX/Sketch/blob/5cf5b6929f6f2a19ba6666ae8133c2280ca9cd57/README.md)
- Date: <https://www.generation-msx.nl/software/radarsoft/dynamic-publisher/2585/>
- <https://marmsx.msxall.com/projetos/sketch/formats.php>
- [Dynamic Publisher Screen (.PCT)](https://marmsx.msxall.com/projetos/sketch/pct_en.php)
- [Dynamic Publisher Font (.FNT)](https://marmsx.msxall.com/projetos/sketch/fnt_en.php)
- [Dynamic Publisher Shape (.STP)](https://marmsx.msxall.com/projetos/sketch/stp_en.php)

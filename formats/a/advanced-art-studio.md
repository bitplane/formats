---
id: advanced-art-studio
name: "Advanced Art Studio"
also_known_as: ["OCP Art Studio", "Advanced OCP Art Studio"]
kinds: ["raster"]
extensions: ["ocp", "scr", "win", "pal"]
mime_types: []
platforms: ["Commodore 64", "Atari ST", "Amstrad CPC", "ZX Spectrum"]
developers: ["Oxford Computer Publishing"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "Advanced Art Studio"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["advancedArtStudio"]
opened_by: "open tool"
status: researched
needs: []
---

# Advanced Art Studio

Advanced Art Studio is a graphics program for the Commodore 64, Atari ST, Amstrad CPC and ZX Spectrum. It is also known as OCP Art Studio or simply Art Studio

## How to recognise it

Commodore 64 files (`.ocp`) are always 10,018 bytes long. Amstrad files come in pairs: a screen (`.scr`) or window (`.win`) with a palette (`.pal`) of the same name.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| OCP Art Studio | 1985 | ZX Spectrum; Amstrad CPC and Commodore 64 followed in 1986 | [Wikipedia](https://en.wikipedia.org/wiki/OCP_Art_Studio) |
| Advanced OCP Art Studio | 1986 | ZX Spectrum 128 | [Wikipedia](https://en.wikipedia.org/wiki/OCP_Art_Studio) |
| Advanced OCP Art Studio | 1987 | Commodore 64, Amstrad CPC and Atari ST | [Wikipedia](https://en.wikipedia.org/wiki/OCP_Art_Studio) |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | Commodore 64 files, and Amstrad windows in screen mode 0, plain or packed |
| wuimg | Commodore 64 files |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout on the Commodore 64
- [GoDot: Advanced OCP Art Studio loader](https://www.godot64.de/german/l_ocp.htm): the parts of the Commodore 64 file (in German)

### More links

- [Advanced Art Studio v1.3](https://csdb.dk/release/?id=132468)
- [Wikipedia Article](https://en.wikipedia.org/wiki/OCP_Art_Studio)

## Samples

- [dexvert samples: advancedArtStudio](https://sembiance.com/fileFormatSamples/image/advancedArtStudio/)

## Original software

None recorded yet.

## Related formats

- [Amstrad CPC Advanced OCP Art Studio window](../a/amstrad-cpc-advanced-ocp-art-studio-window.md): the `.win` files

## Technical specification

From RECOIL's source.

**Commodore 64, 10,018 bytes**, multicolour:

| Offset | Content |
|---|---|
| 0 | load address, 2 bytes |
| 2 | bitmap, 8,000 bytes |
| 8002 | screen colours, 1,000 bytes |
| 9002 | border colour, 1 byte |
| 9003 | background colour, 1 byte |
| 9018 | colour memory, 1,000 bytes |

**Amstrad window (`.win`)**: the picture rows first, then 5 bytes at the end. The first two of the last four bytes give the width in the finest pixels (up to 640) and the next one the height (up to 200). The rows may be packed. Each row has (width + 7) ÷ 8 bytes. RECOIL shows only windows in mode 0, where a byte has two pixels. The left one has its bits 0 to 3 at bits 7, 3, 5 and 1 of the byte, the right one at 6, 2, 4 and 0.

**Packed files** consist of blocks. A block begins with `MJH` and its unpacked size, 2 bytes, low byte first. A byte 1 is followed by a count, where 0 means 256, and the byte to repeat. All other bytes stand for themselves.

**Amstrad palette (`.pal`)**: 239 bytes. The first is the screen mode. The value of colour i is at 3 + 12 × i, a number from 40 to 5F (hex) of the CPC's video chip.

Any of the Amstrad files can have the 128-byte header of the AMSDOS system in front.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Advanced_Art_Studio>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Advanced_Art_Studio), CC0
- [dexvert: `src/format/image/advancedArtStudio.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/advancedArtStudio.js)
- [recoil: `recoil.fu` line 6224](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6224)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 33
- [Wikipedia: OCP Art Studio](https://en.wikipedia.org/wiki/OCP_Art_Studio)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: Advanced OCP Art Studio loader](https://www.godot64.de/german/l_ocp.htm)
- [Advanced Art Studio v1.3](https://csdb.dk/release/?id=132468)

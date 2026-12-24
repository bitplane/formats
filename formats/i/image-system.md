---
id: image-system
name: "Image System"
also_known_as: []
kinds: ["raster"]
extensions: ["ish", "ism"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Image System"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["imageSystem"]
opened_by: "open tool"
status: researched
needs: []
---

# Image System

Image System is a graphics program for the Commodore 64.

## How to recognise it

There is no signature. The extension and the size tell the kind.

## Versions and variants

| Extension | Kind | Size | Source |
|---|---|---|---|
| `.ish` | 320 by 200, 2 colours in each square | 9,194 bytes | RECOIL |
| `.ish` | 320 by 200, two pictures shown in turn, with sprites over the left side | 30,738 bytes | RECOIL |
| `.ism` | wider pixels, 4 colours in each square | 10,218 bytes | dexvert |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| abydos | decodes the picture |
| view64 | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout of both kinds
- [GoDot: Image System loader](https://www.godot64.de/german/l_imgsys.htm): the multicolour kind (in German)

## Samples

- [dexvert samples: imageSystem](https://sembiance.com/fileFormatSamples/image/imageSystem/)

## Original software

- [The Image System](https://csdb.dk/release/?id=86031), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

None recorded yet.

## Technical specification

### Hires, 9,194 bytes

Load address `$4000`. The bitmap is at offset 2, 8,000 bytes, and the colours are at 8,194 (`$6000`), one byte for each square of 8 × 8 pixels: the high half for the set bits, the low half for the clear bits.

### Multicolour, 10,218 bytes

| Offset | Memory | Content |
|---|---|---|
| 0 | | load address `00 3C` |
| 2 | `$3C00` | colour memory, 1,000 bytes used |
| 1,026 | `$4000` | bitmap, 8,000 bytes |
| 9,217 | `$5FFF` | background colour |
| 9,218 | `$6000` | screen colours, 1,000 bytes |

Two bits are a pixel: 00 the background, 01 the high half of the screen colour, 10 its low half, 11 the colour memory. The C64 format list and GoDot's page agree on these places. Nothing is packed; the file has 41 blocks on disk.

### Two pictures with sprites, 30,738 bytes

Only RECOIL's source tells about this kind, and it is laid out quite differently. The first picture starts at offset 2 and the second at 15,370. The numbers here count from the start of a picture:

| Place | Content |
|---|---|
| 0 | bitmap, 1 bit for each pixel |
| `$2000` | sprites of the lower layer |
| `$2A00` | sprites of the upper layer |
| `$3400` | colours for the bitmap |
| `$3C00` | four sprite colours of the lower layer |
| `$3C04` | four sprite colours of the upper layer |

The sprites cover the first 96 pixels of each line, four sprites next to each other. The sprite in column c and row r of the sprites has number 10 × c + r and takes 64 bytes: 21 rows of 3 bytes. A set bit of the upper layer wins, then one of the lower layer, then the bitmap.

## Open questions and notes

- The name of the program that writes the files of 30,738 bytes isn't in RECOIL's source. They may belong to another program that uses the same ending.
- RECOIL takes the bitmap colours of the large kind from the column alone, so that all squares of a column have the same two colours.

## Sources

- Date: <https://csdb.dk/release/?id=86031>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Image_System), CC0
- [dexvert: `src/format/image/imageSystem.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/imageSystem.js)
- [recoil: `recoil.fu` line 12082](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12082)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 206
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: Image System loader](https://www.godot64.de/german/l_imgsys.htm)

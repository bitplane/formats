---
id: dreamcast-vms-icon
name: "Dreamcast VMS icon and eyecatch"
also_known_as: ["VMU save icon", "ICONDATA_VMS", "VMI", "DCI"]
kinds: ["raster", "icon or cursor", "animation"]
extensions: ["vms", "vmi", "dci"]
mime_types: []
platforms: ["Dreamcast", "Visual Memory Unit"]
developers: ["Sega"]
first_released: ">=1998"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Dreamcast VMS icon and eyecatch

Save files of the Sega Dreamcast lie on a small memory card with its own screen, the Visual Memory Unit (VMU). Every save starts with a header that holds one to three small colour icons and, if the game wants it, a larger picture called the eyecatch. A special file with the name `ICONDATA_VMS` holds the icon of the card itself, in black and white and in colour.

## How to recognise it

There is no signature. In a data file the word at 46h is a checksum (CRC-16) over the file, which is a strong test. In a game file for the VMU the same header starts at 200h. `ICONDATA_VMS` is known by its name.

## Versions and variants

| Form | What it is |
|---|---|
| `.vms` data file | the save as it lies on the card, header at 0 |
| `.vms` game file | a program for the VMU, header at 200h |
| `ICONDATA_VMS` | the icon of the card |
| `.vmi` | a companion of 108 bytes for downloads: checksum, texts, date and file names; no picture |
| `.dci` | the 32-byte directory entry and then the file, with the bytes of every group of four in reverse order |

## What opens it

| Program | What it does |
|---|---|
| [ROM Properties Page shell extension](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Console/DreamcastSave.cpp) | shows icons and the eyecatch of `.vms`, `.vmi` and `.dci` files |
| [retro-image](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/vmu.rs) | reads the icons of `.vms` files and of `ICONDATA_VMS`, not the eyecatch |

| [dcvmu-tool](https://github.com/bucanero/dcvmu-tool/tree/fa9bf6d37ef8ebc25c25e4b3968df8428b94ac41) (C) | writes the icons and the eyecatch as PNG and a moving icon as GIF; takes both icons out of `ICONDATA_VMS`; reads `.vms`, `.vmi` and `.dci` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Marcus Comstedt, "VMS file header"](https://mc.pp.se/dc/vms/fileheader.html): header, icons, eyecatch and checksum
- [Marcus Comstedt, "ICONDATA_VMS"](https://mc.pp.se/dc/vms/icondata.html): the icon of the card
- [ROM Properties: dc_structs.h](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Console/dc_structs.h): the same structures, with `.vmi` and `.dci`

## Samples

- [Programs and games for the VMU](https://archive.org/details/dreamcast-vmu): in `VMU Aplicaciones.7z` `Aplicaciones/VM-A-Sketch v1.3 (2000)(RAMTronics)(PD).vms` and others (not opened)
- [Saves of ChuChu Rocket!](https://archive.org/details/reamcast-express-vol.-6-japan-disc-1-special-disk-ccr-vmu-files): `CHU_CHU_.VMI`, `CHU_CHU_.VMS` and others (not opened)

## Original software

- [Dream Explorer 0.85](https://archive.org/details/dream-explorer-by-speud), Speud, June 2006, a program by a fan that shows and copies saves, for the Dreamcast

## Related formats

- [PVR Texture (Sega Dreamcast)](../p/pvr-texture.md): the textures of the console's games

## Technical specification

Numbers have the low byte first.

**Header of a save**

| Offset | Size | Content |
|---|---|---|
| 00h | 16 | description for the VMU's screen, Shift-JIS, filled with spaces |
| 10h | 32 | description for the console's file manager, Shift-JIS, filled with spaces |
| 30h | 16 | name of the program that made it, filled with zeros |
| 40h | 2 | number of icons, up to 3 |
| 42h | 2 | speed of the animation |
| 44h | 2 | kind of eyecatch, 0 to 3 |
| 46h | 2 | checksum, not used in game files |
| 48h | 4 | size of the save data, not used in game files |
| 4Ch | 20 | reserved |
| 60h | 32 | palette of 16 colours for the icons |
| 80h | 512 each | the icons |

A colour is a word with four bits each of opacity (highest), red, green and blue. An icon has 32 by 32 pixels of 4 bits, rows from the top, left pixel in the high half of the byte.

The eyecatch follows the last icon and has 72 by 56 pixels:

| Kind | Content |
|---|---|
| 0 | none |
| 1 | 8,064 bytes, a 16-bit colour for each pixel |
| 2 | 256 colours (512 bytes), then 4,032 bytes, one for each pixel |
| 3 | 16 colours (32 bytes), then 2,016 bytes, two pixels in each |

The checksum starts at 0 and works with the polynomial 1021h, highest bit first, over header, icons, eyecatch and data, with the checksum's own two bytes taken as 0. By the README of dcvmu-tool, some games never fill it in and leave 0000.

**ICONDATA_VMS.** 16 bytes of text; at 10h the offset of the black and white icon; at 14h the offset of the colour icon, or 0. The first has 32 by 32 pixels of 1 bit (128 bytes, a set bit is black). The second is a palette of 32 bytes and 512 bytes of pixels, both as above. If it starts at 60h, the file also works as a normal save with one icon.

## Open questions and notes

The authors of the ROM Properties extension note that they have not tested the 16-bit eyecatch.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dreamcast>
- [Marcus Comstedt, "VMS file header"](https://mc.pp.se/dc/vms/fileheader.html)
- [Marcus Comstedt, "ICONDATA_VMS"](https://mc.pp.se/dc/vms/icondata.html)
- [ROM Properties: dc_structs.h](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Console/dc_structs.h)

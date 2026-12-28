---
id: playstation-memory-card-icon
name: "PlayStation memory card icon"
also_known_as: ["PlayStation save icon", "PocketStation icon"]
kinds: ["raster", "icon or cursor", "animation"]
extensions: ["mcr", "mcd", "psm", "ps", "ddf", "mem", "psx", "gme", "mcs", "psv"]
mime_types: []
platforms: ["PlayStation", "PocketStation"]
developers: ["Sony"]
first_released: ">=1994"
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

# PlayStation memory card icon

Every save on a memory card of the first PlayStation starts with a small colour icon of up to three frames, which the console shows in its memory card menu. Saves for the PocketStation, a memory card with its own small screen, have black and white icons as well. The icons are found in many kinds of files, from the whole card down to a single save.

## How to recognise it

The save itself starts with `SC`, then a byte 11h, 12h or 13h. An image of a whole card has 131,072 bytes and starts with `MC`.

## Versions and variants

| File | What stands in front |
|---|---|
| `.mcr`, `.mcd`, `.psm`, `.ps`, `.ddf` | nothing: the whole card |
| `.mem` (Connectix Virtual Game Station) | 64 bytes, starting with `VgsM` |
| `.psx` (PlayStation Magazine) | 256 bytes, starting with `PSV` |
| `.gme` (DexDrive) | 3,904 bytes, starting with `123-456-STD` |
| single save for Action Replay and Xploder | 54 bytes: file name (21) and title (33) |
| `.mcs`, single save | 128 bytes: the directory entry of the card |
| `.psv` (PlayStation 3) | 132 bytes, starting with a zero byte and `VSP` |

## What opens it

| Program | What it does |
|---|---|
| [ROM Properties Page shell extension](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Console/PlayStationSave.cpp) | shows the icon of a single save: plain, with 54 or 128 bytes in front, and `.psv` |
| [retro-image](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/ps1_memory_card.rs) | shows the icons of all saves of a whole card without a header |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Martin Korth, "Nocash PSX specifications"](https://problemkaputt.de/psx-spx.htm): the chapters "Memory Card Data Format", "Memory Card Images" and "Pocketstation File Header/Icons"
- [ROM Properties: ps1_structs.h](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Console/ps1_structs.h): the headers of single saves and of `.psv`
- [The chapter "Memory Card Data Format"](https://problemkaputt.de/psxspx-memory-card-data-format.htm) of the same text on a page of its own: directory, list of broken sectors, first frame of a save
- [Net Yaroze, documentation](https://archive.org/details/NetYarozeDocumentation): user guide and library reference by Sony

## Samples

- [Saves from a used PocketStation](https://archive.org/details/pocketstation-save-rips): `memory_card.zip` and `raw.zip`, with a list of the games

## Original software

- [PlayStation SDK 4.4](https://archive.org/details/playstation-sdk_202301) (Sony, Japan)
- [PSY-Q for the PlayStation](https://archive.org/details/disc-2.7z_202504) (1995)
- [PsyQ SDK 4.6](https://archive.org/details/psyq-sdk) (Sony). Changed copy: "altered and messy", by its description; no unchanged copy of this version was found
- [PocketStation collection](https://archive.org/details/Sony_Pocketstation_TOSEC_2012_04_23): games and saves for the PocketStation

## Related formats

- [TIM (PlayStation graphics)](../t/tim-playstation-graphics.md): the normal picture format of this console

## Technical specification

Numbers have the low byte first.

A card has 16 blocks of 8,192 bytes, each of 64 frames of 128 bytes. Block 0 is the directory: frame 0 starts with `MC`, and the frames 1 to 15 describe the other blocks. Frames 16 to 35 list broken frames, and 36 to 55 can hold their replacements.

**Frame of the directory**

| Offset | Size | Content |
|---|---|---|
| 00h | 4 | state: 51h first (or only) block of a save, 52h middle, 53h last; A0h free; A1h, A2h, A3h the same three when deleted |
| 04h | 4 | size of the save in bytes, in its first block |
| 08h | 2 | number of the next block, less 1, or FFFFh |
| 0Ah | 21 | file name in ASCII, up to 20 characters, ending with 00h |
| 7Fh | 1 | all 127 bytes before it combined with XOR |

**First frame of a save**

| Offset | Size | Content |
|---|---|---|
| 00h | 2 | `SC` |
| 02h | 1 | 11h, 12h or 13h for one, two or three pictures |
| 03h | 1 | number of blocks |
| 04h | 64 | title in Shift-JIS |
| 44h | 12 | reserved |
| 50h | 2 | PocketStation: number of black and white pictures for the file list |
| 52h | 4 | PocketStation: `MCX0`, or `MCX1` with a stored state |
| 56h | 1 | PocketStation: number of entries in the list of program icons |
| 57h | 1 | PocketStation: number of functions |
| 58h | 8 | PocketStation: reserved, start address |
| 60h | 32 | palette of 16 colours |

The pictures follow at 80h, 128 bytes each: 16 by 16 pixels of 4 bits, the low half of a byte on the left. Two pictures change every 16 frames of a PAL screen, three every 11. A colour has 5 bits each of red (lowest), green and blue; 0000 is transparent and 8000h is solid black.

**PocketStation.** After the colour pictures come 2,048 bytes of stored state (only with `MCX1`), the table of functions (8 bytes each, filled up to a multiple of 128), the pictures for the file list, and the list of program icons (8 bytes each: number of pictures, time for each in thirtieths of a second, address). A black and white picture has 32 by 32 pixels in 128 bytes: one number of 32 bits for each row from the top, the lowest bit on the left, 1 for black.

## Open questions and notes

Nocash calls the byte at 03h unclear: in some files it may be the number of the block. ROM Properties takes 16h, 17h and 18h at 02h as well, with the same meaning as 11h to 13h, and knows a third PocketStation mark, `CRD0`.

## Sources

- Date: <https://en.wikipedia.org/wiki/PlayStation_%28console%29>
- [Martin Korth, "Nocash PSX specifications"](https://problemkaputt.de/psx-spx.htm)
- [ROM Properties: ps1_structs.h](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Console/ps1_structs.h)
- [The chapter "Memory Card Data Format"](https://problemkaputt.de/psxspx-memory-card-data-format.htm)

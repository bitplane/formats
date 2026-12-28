---
id: igz-texture
name: "IGZ texture (Crash Bandicoot N. Sane Trilogy)"
also_known_as: []
kinds: ["texture", "document, catalogue or container"]
extensions: ["igz"]
mime_types: []
platforms: ["PlayStation 4", "Windows", "Nintendo Switch"]
developers: ["Vicarious Visions"]
first_released: "<=2017"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# IGZ texture (Crash Bandicoot N. Sane Trilogy)

A file for any object of the game engine, used in Crash Bandicoot N. Sane Trilogy and Crash Team Racing Nitro-Fueled. This page is about the files that hold one texture. The format of the pixels isn't a small number but a checksum, with other values for each console.

## How to recognise it

Begins with the bytes 01 5A 47 49, which is `IGZ` and 1 with the last byte first.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Switch Toolbox](https://github.com/KillzXGaming/Switch-Toolbox) (Windows) | shows, exports and replaces the texture |
| [QuickBMS script](https://github.com/RandomTBush/RTB-QuickBMS-Scripts/blob/002cf728622a9eef4cbd9bc56020e1549845dec4/Textures/CrashNSaneTrilogy_IGZTex.bms) | converts to DDS or GNF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Switch Toolbox, [`IGZ_Structure.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/CrashBandicoot/IGZ_Structure.cs) and [`IGZ_TEX.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/CrashBandicoot/IGZ_TEX.cs)
- [QuickBMS script](https://github.com/RandomTBush/RTB-QuickBMS-Scripts/blob/002cf728622a9eef4cbd9bc56020e1549845dec4/Textures/CrashNSaneTrilogy_IGZTex.bms): a second reader that agrees

## Samples

None recorded yet.

## Original software

- [Crash Bandicoot N. Sane Trilogy](https://store.steampowered.com/app/731490), Windows, at Steam, 2018
- [Crash Team Racing Nitro-Fueled](https://archive.org/details/crash-team-racing-nitro-fueled-jogo-cusa-13795-usa), PlayStation 4, American edition

Neither was opened for this page.

## Related formats

None known.

## Technical specification

The low byte comes first, and numbers have 4 bytes if nothing else is said.

The header has the signature, the version (10), two numbers that aren't known, the number of sections, and 4 bytes that are skipped. At 0x18 a list of blocks begins, with 16 bytes for each: place, size and two numbers that aren't known. It ends with a place of 0.

**The first block** (the script expects it at 0x800) holds the sections. Each begins with a name of 4 letters, a count, its size and the place of its data, counted from the start of the section. Among them:

- `TSTR`: names that end with a zero. The first is the name of the texture
- `EXID`: pairs of checksums. The first number of a pair says the format

**The second block** describes the texture, if it has 192 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0x48 | 2 | width |
| 0x4A | 2 | height |
| 0x4C | 2 | depth |
| 0x4E | 2 | number of mipmaps |
| 0x50 | 2 | number of layers |
| 0x52 | 22 | not known |
| 0x68 | 4 | size of the picture |

**The third block** is the picture data, up to the end of the file.

| Format | Windows | Switch | PlayStation 4 |
|---|---|---|---|
| BC1 | 9D3B06CD | 1B282851 | F8313483 |
| BC3 | DA888839 | 37456ECD, D0124568 | F0B976CF |
| BC5 | 78B94718 | | 7D081E6A |
| 32 bits | 994608DE | 8EBE8CF2 | 9B54FB48 (red first), EDF22608 (blue first) |

Switch Toolbox shows the picture upside down from the way it is stored, so the bottom row comes first.

## Open questions and notes

- The author of Switch Toolbox wasn't sure whether the Switch files keep their pixels in tiles, and reads them as plain data.

## Sources

- Maker: [Crash Bandicoot N. Sane Trilogy at Steam](https://store.steampowered.com/app/731490)
- Date: <https://en.wikipedia.org/wiki/Crash_Bandicoot_N._Sane_Trilogy>
- [`IGZ_Structure.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/CrashBandicoot/IGZ_Structure.cs)
- [`IGZ_TEX.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/CrashBandicoot/IGZ_TEX.cs)
- [QuickBMS script](https://github.com/RandomTBush/RTB-QuickBMS-Scripts/blob/002cf728622a9eef4cbd9bc56020e1549845dec4/Textures/CrashNSaneTrilogy_IGZTex.bms)

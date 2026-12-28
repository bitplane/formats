---
id: amstrad-cpc-snapshot
name: "Amstrad CPC snapshot (SNA)"
also_known_as: ["CPCEMU snapshot"]
kinds: ["document, catalogue or container"]
extensions: ["sna"]
mime_types: []
platforms: ["Amstrad CPC"]
developers: ["Marco Vieth"]
first_released: "<=1994"
date_basis: "sourced limit: the version history of CPCEMU names snapshots in an entry of August and September 1994"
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

# Amstrad CPC snapshot (SNA)

The whole state of an Amstrad CPC home computer, saved by an emulator: memory, processor, colours and sound chip. The picture that was on the screen lies in the memory.

## How to recognise it

The first eight bytes are `MV - SNA`.

## Versions and variants

| Version (byte 16) | Added |
|---|---|
| 1 | registers and memory |
| 2 | model of the computer, screen modes |
| 3 | names of the disks, state of the disk drives, the printer and the screen chip. Memory may be in packed blocks after the header |

## What opens it

| Program | What it does |
|---|---|
| [Caprice32](https://github.com/ColinPitrat/caprice32/blob/5fb4644f79ab53b04b36d3492f5c766684d8ecef/src/slotshandler.cpp) | Reads and writes it, only with unpacked memory |
| [MAME](https://github.com/mamedev/mame/blob/700b394169920d073f79ebe3bcd738b9b3d1570e/src/mame/amstrad/amstrad_m.cpp) | Reads unpacked memory of 64 or 128 KB |
| [8BitAnalysers](https://github.com/TheGoodDoktor/8BitAnalysers/blob/f4f8c2737fe2f82e58e355da076d443e31764315/Source/CPC/SnapshotLoaders/SNALoader.cpp) | Reads unpacked memory, or the packed first 64 KB |
| [CPCCore](https://github.com/Tom1975/CPCCore/blob/fdb499c5b9c03752b8bc39c6fe3ab1cdb9594dd0/CPCCoreEmu/Snapshot.cpp) | Reads packed and unpacked memory |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Caprice32, [cap32.h](https://github.com/ColinPitrat/caprice32/blob/5fb4644f79ab53b04b36d3492f5c766684d8ecef/src/cap32.h): the header field by field
- [Manual of CPCEMU 1.6](https://cpc-emu.org/linux/cpcemu_e.txt), 2001: how snapshots are saved and loaded. Its list of contents has a section on their structure (7.7.2)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Amstrad CPC screen dump](../a/amstrad-cpc-screen-dump.md): the screen memory alone.
- [ZX Spectrum snapshot (SNA)](../z/zx-spectrum-sna.md): another format with the same ending.

## Technical specification

Two-byte numbers are low byte first.

| Offset | Bytes | Content |
|---|---|---|
| 0 | 8 | `MV - SNA` |
| 8 | 8 | not used |
| 16 | 1 | version |
| 17 | 29 | registers of the Z80 processor |
| 46 | 1 | chosen pen |
| 47 | 17 | colours of the 16 pens and the border |
| 64 | 1 | the low two bits are the screen mode |
| 65 | 1 | which memory banks are in use |
| 66 | 1 | chosen register of the screen chip |
| 67 | 18 | registers of the screen chip (CRTC) |
| 85 | 1 | number of the upper ROM |
| 86 | 4 | port chip |
| 90 | 17 | sound chip: chosen register, then 16 registers |
| 107 | 2 | size of the memory in KB, 0 if it is only in blocks |
| 109 | 1 | model, from version 2: 0 = 464, 1 = 664, 2 = 6128, 4 = 6128 Plus, 5 = 464 Plus, 6 = GX4000 |
| 110 | 146 | more state from versions 2 and 3, or nothing |

The memory follows at byte 256.

**Picture.** The low 5 bits of a colour are the number of one of the computer's hardware colours. Registers 12 (high byte) and 13 (low byte) of the screen chip, at bytes 79 and 80, say where the picture starts in the memory. How the bytes make pixels is told under [Amstrad CPC screen dump](../a/amstrad-cpc-screen-dump.md).

**Blocks.** Four letters, the length in four bytes with the low byte first, then the data. `MEM0` is the first 64 KB of memory. `MEM1` to `MEM8` are 64 KB of added memory each. The memory is packed with one mark, 0xE5:

| Bytes | Meaning |
|---|---|
| 0xE5, 0 | one byte 0xE5 |
| 0xE5, n, b | n times the byte b |
| any other | itself |

CPCCore also names the blocks `CPC+`, `ROMS`, `BRKS`, `DSCA` and `DSCB`.

## Open questions and notes

- 8BitAnalysers takes a `MEM0` block of exactly 65,536 bytes as not packed, and refuses it. CPCCore unpacks every block.
- A program can change colours and mode while the picture is drawn. The header has only the last state, so some pictures can't be shown right from it.
- MAME calls the files "CPCEMU style snapshots", after the emulator CPCEMU by Marco Vieth. Descriptions on two fan sites could not be opened.

## Sources

- Date: [manual of CPCEMU 1.6](https://cpc-emu.org/linux/cpcemu_e.txt), 2001: the entry for version 1.1b. Also the maker
- [Caprice32, cap32.h](https://github.com/ColinPitrat/caprice32/blob/5fb4644f79ab53b04b36d3492f5c766684d8ecef/src/cap32.h)
- [Caprice32, slotshandler.cpp](https://github.com/ColinPitrat/caprice32/blob/5fb4644f79ab53b04b36d3492f5c766684d8ecef/src/slotshandler.cpp)
- [Caprice32, cap32.cpp](https://github.com/ColinPitrat/caprice32/blob/5fb4644f79ab53b04b36d3492f5c766684d8ecef/src/cap32.cpp)
- [MAME, amstrad_m.cpp](https://github.com/mamedev/mame/blob/700b394169920d073f79ebe3bcd738b9b3d1570e/src/mame/amstrad/amstrad_m.cpp)
- [8BitAnalysers, SNALoader.cpp](https://github.com/TheGoodDoktor/8BitAnalysers/blob/f4f8c2737fe2f82e58e355da076d443e31764315/Source/CPC/SnapshotLoaders/SNALoader.cpp)
- [CPCCore, Snapshot.cpp](https://github.com/Tom1975/CPCCore/blob/fdb499c5b9c03752b8bc39c6fe3ab1cdb9594dd0/CPCCoreEmu/Snapshot.cpp)

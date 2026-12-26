---
id: sonic-rush-bbg
name: "Sonic Rush background (BBG)"
also_known_as: ["BBG"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["bbg"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Dimps", "Sonic Team"]
first_released: "<=2005"
date_basis: "sourced limit: the year of the game, [Wikipedia](https://en.wikipedia.org/wiki/Sonic_Rush)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "second reader", "specification"]
---

# Sonic Rush background (BBG)

Backgrounds and other screens of the game Sonic Rush for the Nintendo DS.

## How to recognise it

The first four bytes are `BBG` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [sonic-rush-tools](https://github.com/NotKit/sonic-rush-tools/blob/879d5131f99129b72019ea5b6431d122e478e079/bbg.py) (Python 2) | turns them into PNG files and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- sonic-rush-tools: [`bbg.py`](https://github.com/NotKit/sonic-rush-tools/blob/879d5131f99129b72019ea5b6431d122e478e079/bbg.py)

## Samples

None recorded yet.

## Original software

- Sonic Rush

## Related formats

- [Sonic Rush sprite (BAC)](../s/sonic-rush-bac.md): the figures of the same game

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `BBG` and a zero byte |
| 4 | 4 | length |
| 8 | 4 | offset of the tiles |
| 12 | 4 | offset of the map |
| 16 | 4 | offset of the palette |
| 20 | 4 | kind: 1 for 4 bits, 2 for 8 bits. 5 is also found and read as 8 bits |
| 24 | 2 | width in tiles |
| 26 | 2 | height in tiles |
| 28 | 2 | number of the palette, in the bits from 4 up |
| 30 | 2 | not known |

If all three offsets are the same, the file holds only a palette.

Each of the three parts starts with 4 bytes. The lowest byte says how it is packed: 0 not at all, 0x10 with the LZ77 method of the console. The other 3 bytes are the unpacked length.

Colours have 2 bytes with 5 bits each, red lowest. Tiles have 8×8 pixels. A map entry has 2 bytes in the usual form of the console: bits 0 to 9 tile number, bit 10 mirrored left to right, bit 11 mirrored top to bottom, bits 12 to 15 palette.

## Open questions and notes

- The tile numbers of a map needn't start at 0, because the game loads several sets of tiles. The tool subtracts the number where the set of the file starts.
- Still to find: the meaning of kind 5

## Sources

- [Wikipedia: Sonic Rush](https://en.wikipedia.org/wiki/Sonic_Rush): makers and year
- [`bbg.py`](https://github.com/NotKit/sonic-rush-tools/blob/879d5131f99129b72019ea5b6431d122e478e079/bbg.py)

---
id: rdp-bitmap-cache
name: "Remote Desktop bitmap cache"
also_known_as: ["RDP bitmap cache", "Terminal Services bitmap cache", "BMC"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["bmc", "bin"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Remote Desktop bitmap cache

The store in which Microsoft's Remote Desktop client keeps small tiles of the pictures it has been sent, so that they needn't be sent again. A file is a row of tiles of at most 64 × 64 pixels. It doesn't say where on the screen a tile belongs.

## How to recognise it

Newer files, with names like `cache0000.bin`, start with the text `RDP8bmp` and a zero byte. Older ones, such as `bcache22.bmc`, have no header.

## Versions and variants

| Kind | Names | Pixels |
| --- | --- | --- |
| Older | `bcache2.bmc`, `bcache22.bmc`, `bcache23.bmc`, `bcache24.bmc` | 8, 16, 24 and 32 bits; may be packed |
| Newer | `cache`, four more characters, `.bin` | 32 bits, never packed |

## What opens it

| Program | What it does |
|---|---|
| bmc-tools (Python) | reads both kinds and saves the tiles as BMP; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`bmc-tools.py`](https://github.com/ANSSI-FR/bmc-tools/blob/5a4cad32be78b3b874aeec910cb478e04ba3501e/bmc-tools.py): both kinds of file and all ways of packing. By ANSSI, the French agency for the security of information systems.
- [Microsoft: Interleaved RLE](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-rdpbcgr/b3b60873-16a8-4cbc-8aaa-5f0a93083280): the packing of the tiles, from the description of the protocol. It says nothing about the files.

## Samples

None recorded yet.

## Original software

The Remote Desktop client is a part of Windows.

## Related formats

None known.

## Technical specification

Low byte first.

**Newer files.** 8 bytes `RDP8bmp` and zero, a 32-bit version, then the tiles. Each tile has two 32-bit keys, 16-bit width, 16-bit height, and width × height × 4 bytes: blue, green, red and one byte that isn't used. The top row comes first.

**Older files.** Tiles follow from the first byte. The tile header has 20 bytes: two 32-bit keys, 16-bit width, 16-bit height, 32-bit length of the data, 32-bit flags. The flag with the value 8 means packed. The space after the header always has 64 × 64 × bytes per pixel, whatever the size of the tile; what lies after the tile's own data is left over from earlier tiles. The bottom row comes first. If a tile isn't packed, the bytes per pixel are length ÷ (width × height). With 2 bytes the pixels are RGB565, with blue in the lowest bits. With 1 byte they are numbers of colours in a table that isn't in the file; bmc-tools has one built in. bmc-tools treats packed tiles as RGB565.

**Packing** (Microsoft's "interleaved RLE"). Every order begins with a byte that holds the kind and the length.

| First byte | Kind | Length |
| --- | --- | --- |
| 00–1F | background run | lower 5 bits; if 0, next byte + 32 |
| 20–3F | foreground run | the same |
| 40–5F | foreground and background by a bit mask | lower 5 bits × 8; if 0, next byte + 1 |
| 60–7F | run of one colour, which follows | as in the first row |
| 80–9F | plain pixels, which follow | as in the first row |
| C0–CF | new foreground colour, then a foreground run | lower 4 bits; if 0, next byte + 16 |
| D0–DF | new foreground colour, then a bit mask | lower 4 bits × 8; if 0, next byte + 1 |
| E0–EF | pairs of two colours, which follow | lower 4 bits; if 0, next byte + 16; counts pairs |
| F0, F1, F2, F3, F4 | background, foreground, bit mask, one colour, plain pixels | the next 2 bytes, low byte first, nothing added |
| F6, F7, F8 | new foreground and run, new foreground and mask, pairs | the same |
| F9, FA | eight pixels by the fixed masks 03 and 05 | 8 |
| FD, FE | one white pixel, one black pixel | 1 |

- A background pixel is a copy of the pixel one row before it in the data. A foreground pixel is that pixel XOR the foreground colour. In the first row, background is black and foreground is the foreground colour itself.
- The foreground colour starts as white.
- Masks are read from the lowest bit; 1 means foreground.
- If a background run directly follows another one, its first pixel is a foreground pixel. This pixel counts as a part of the length.

## Open questions and notes

- The last rule has an exception in Microsoft's text: no foreground pixel if the first of the two runs lies in the first row and the second one in the second. bmc-tools decides by the number of whole rows that were done after the first run. The two differ if the first run ends exactly at the end of the first row: bmc-tools still puts in the pixel there.

## Sources

- Date: no source
- [`bmc-tools.py`](https://github.com/ANSSI-FR/bmc-tools/blob/5a4cad32be78b3b874aeec910cb478e04ba3501e/bmc-tools.py)
- [Microsoft: Interleaved RLE](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-rdpbcgr/b3b60873-16a8-4cbc-8aaa-5f0a93083280)

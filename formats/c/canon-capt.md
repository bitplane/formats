---
id: canon-capt
name: "Canon CAPT printer data"
also_known_as: ["Canon Advanced Printing Technology", "Hi-SCoA", "SCoA"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Canon LBP printers"]
developers: ["Canon"]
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
needs: ["date", "samples", "specification"]
---

# Canon CAPT printer data

The data that Canon's cheap laser printers of the LBP series take, such as the LBP-810 and LBP-2900. The computer makes the whole black-and-white page and sends it in packed bands. The packing is called SCoA or, on newer models, Hi-SCoA. Canon hasn't published it; volunteers worked it out.

## How to recognise it

There is no fixed signature. The data is a chain of packets, each with a 16-bit command number and a 16-bit length, low byte first. A captured job has the command `C0A0` (hex) many times, with the packed picture.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| SCoA | older printers; the notes of captdriver leave the packing open | captdriver |
| Hi-SCoA | newer printers such as the LBP-2900 and LBP-3010 | captdriver |

## What opens it

| Program | What it does |
|---|---|
| [captdriver](https://github.com/agalakhov/captdriver) | driver for CUPS; writes. Its test programs unpack Hi-SCoA data and list the packets of a captured job |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- captdriver, [`SPECS`](https://github.com/agalakhov/captdriver/blob/175f8ff4464591feb67728c7752ac752c7b48d43/SPECS): the packets, the page settings and Hi-SCoA. It says itself that it isn't complete
- captdriver, [`hiscoa-decompress.c`](https://github.com/agalakhov/captdriver/blob/175f8ff4464591feb67728c7752ac752c7b48d43/tests/hiscoa-decompress.c) and [`hiscoa-compress.c`](https://github.com/agalakhov/captdriver/blob/175f8ff4464591feb67728c7752ac752c7b48d43/src/hiscoa-compress.c): unpacking and packing
- captdriver, [`captdefilter.c`](https://github.com/agalakhov/captdriver/blob/175f8ff4464591feb67728c7752ac752c7b48d43/tests/captdefilter.c): splits a captured job into packets

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Canon BJC printer raster](../c/canon-bjc.md): the data for Canon's inkjet printers
- [Samsung SMART printer data (SmartGDI)](../s/samsung-smartgdi.md): the same idea from Samsung
- [JBIG](../j/jbig.md): the packing that other cheap laser printers use

## Technical specification

**Packets.** Two bytes of command number, two bytes of length including these four, then the data. Numbers have the low byte first.

| Command (hex) | Meaning |
|---|---|
| `D0A0` | page: among others darkness, paper size, margins, bytes in a line, number of lines, and the paper's width and height in 1/600 inch |
| `D0A4` | settings for Hi-SCoA: the distances L3, L5, L0, L2 and L4 used below |
| `D0A9` | holds several commands |
| `C0A0` | packed picture |
| `C0A4` | end of the picture |

In `D0A0` the bytes in a line are at offset 26 and the number of lines at 28.

**Hi-SCoA.** Bits are taken from the highest to the lowest, after each byte is XORed with `43`. The decoder keeps the last 16 single bytes in a list, the newest at the front. A command is a row of ones ended by a zero:

| Bits | Meaning |
|---|---|
| `0` | copy from distance 0, then a length |
| `10` | four bits i follow: write entry 15 − i of the list and move it to the front |
| `1100` | copy from distance 2, then a length; after that distances 0 and 2 change places |
| `1101` | eight bits follow: a new byte, written and put at the front of the list |
| `1110` | copy from distance 3, then a length |
| `11110` | copy from distance 4, then a length |
| `111110` | copy from distance 5, then a length; after that distances 3 and 5 change places |
| `11111100` | adds to the length of the next copy, see below |
| `11111101` | write a zero byte and put it at the front of the list |
| `11111110` | end; two more bits: 00 end of the band, 01 end of the page |
| `11111111` | does nothing |

Distances count back in bytes from the place that is written next, so 1 is the byte before. Distances 0 and 2 are L0 and L2 plus the number of bytes in a line; 3, 4 and 5 are L3, L4 and L5 as they are. The line above is thus reached through L0 or L2 = 0. Examples in the notes: L2 −7, L3 1, L5 4.

**Length of a copy.** Count ones up to a zero, at most five; call it n. Six ones mean the length 0. With n = 0 more bits follow: `0` is 1, `11` is 2 and `10` is 3. Otherwise n + 1 bits N follow, and the length is 2^(n+2) − 1 − N.

**Longer copies.** After `11111100` come two bits n and then n bits N. 128 × (2^(n+1) − 1 − N) is added to the length of the next copy.

## Open questions and notes

- For longer copies `SPECS` gives 128 × (2^n − 1 − N). The packer and the unpacker of the same project both work with 2^(n+1), and only that fits: with 2^n the smallest case would add nothing.
- The tables for older models with plain SCoA are still open.
- Copies of captdriver exist in several other repositories. No reader made without it was found.

## Sources

- Date: no source
- [`SPECS`](https://github.com/agalakhov/captdriver/blob/175f8ff4464591feb67728c7752ac752c7b48d43/SPECS)
- [`hiscoa-decompress.c`](https://github.com/agalakhov/captdriver/blob/175f8ff4464591feb67728c7752ac752c7b48d43/tests/hiscoa-decompress.c)
- [`hiscoa-compress.c`](https://github.com/agalakhov/captdriver/blob/175f8ff4464591feb67728c7752ac752c7b48d43/src/hiscoa-compress.c)
- [`captdefilter.c`](https://github.com/agalakhov/captdriver/blob/175f8ff4464591feb67728c7752ac752c7b48d43/tests/captdefilter.c)

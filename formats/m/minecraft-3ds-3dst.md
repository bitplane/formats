---
id: minecraft-3ds-3dst
name: "Minecraft 3DS texture (3DST)"
also_known_as: ["3DST"]
kinds: ["texture"]
extensions: ["3dst"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Other Ocean Interactive"]
first_released: "<=2017"
date_basis: "sourced limit: Minecraft came out for the New Nintendo 3DS on 13 September 2017 (Wikipedia)"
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

# Minecraft 3DS texture (3DST)

Textures and skins of Minecraft for the New Nintendo 3DS.

## How to recognise it

Begins with `3DST` and the number 3 (4 bytes, low byte first). The [Nintendo Anime Channel](../n/nintendo-anime-channel-3dst.md) has files with the same ending that begin with `texture`.

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| [py3dst](https://github.com/STBrian/py3dst) (Python) | shows, changes and writes seven of the ten kinds of pixels |
| [3DST-Converter](https://github.com/Cracko298/3DST-Converter) (Python) | changes the kind with 32 bits to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- py3dst: [`tex3dst.py`](https://github.com/STBrian/py3dst/blob/501712ee5e58a607f8d815f42368a2bf9a147b5e/src/py3dst/tex3dst.py)
- [MC-3DST-Documentation](https://github.com/Cracko298/MC-3DST-Documentation/blob/f1cf0089444595e60f0ada3ea67595d8f61473f2/README.md): the header, and the pixels of skins

## Samples

None recorded yet.

## Original software

- [Minecraft: New Nintendo 3DS Edition, updates](https://archive.org/details/Minecraft-New-3DS), New Nintendo 3DS

Perhaps a changed copy, because its page calls it modified, without saying what was done; no unchanged copy of the whole game was found:

- [Minecraft: New Nintendo 3DS Edition](https://archive.org/details/minecraft-new-nintendo-3-ds-edition-usa.-3ds), New Nintendo 3DS, USA

## Related formats

- [Nintendo Anime Channel texture (3DST)](../n/nintendo-anime-channel-3dst.md): another format with the same ending
- [Nintendo BCLIM / BFLIM](../n/nintendo-bclim-bflim.md): stores the pixels in the same order

## Technical specification

The header has 32 bytes. All numbers take 4 bytes, low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | `3DST` |
| 0x04 | mode, 3 in the files known |
| 0x08 | kind of pixels |
| 0x0C, 0x10 | width and height as stored, both a power of 2 |
| 0x14, 0x18 | width and height that are used |
| 0x1C | number of sizes, at least 1 |

| Kind | Pixels |
|---|---|
| 0 | 32 bits: alpha, blue, green, red, a byte each |
| 1 | 24 bits: blue, green, red |
| 2 | 16 bits: 5 red, 5 green, 5 blue, 1 alpha, red in the highest bits |
| 3 | 16 bits: 5 red, 6 green, 5 blue |
| 4 | 16 bits: 4 each of red, green, blue, alpha |
| 5 | 16 bits: a byte of alpha, a byte of grey |
| 6 | two values of 8 bits (HILO8) |
| 7 | 8 bits of grey |
| 8 | 8 bits of alpha |
| 9 | 8 bits: grey in the upper half, alpha in the lower |

The pixels follow at 0x20. They lie in tiles of 8 × 8 pixels, row by row. In a tile the bits of the place of a pixel, from the lowest on, belong in turn to x and y.

The picture is stored upside down, with the bottom row first. If the used height is smaller than the stored one, the unused rows are at the bottom of the picture, so they come first in the file. Smaller sizes follow, each half as wide and high as the one before, and also upside down.

## Open questions and notes

- The documentation and 3DST-Converter call the pixels with 32 bits ETC2. They aren't packed.
- 3DST-Converter reads the pixels of a tile in plain rows and doesn't turn the picture over. py3dst uses the order above, which other formats of the 3DS have, too.
- py3dst only names the kinds 6, 7 and 8. It doesn't read them.
- The documentation calls the used width and height at 0x14 and 0x18 checksums.

## Sources

- Date: <https://en.wikipedia.org/wiki/Minecraft>
- <https://github.com/Cracko298/3DST-Converter/blob/6cacd0cbfe5023f35c7b05f4a67b1f1fcedcc3cc/etc_converter.py>
- [`tex3dst.py`](https://github.com/STBrian/py3dst/blob/501712ee5e58a607f8d815f42368a2bf9a147b5e/src/py3dst/tex3dst.py)
- [MC-3DST-Documentation](https://github.com/Cracko298/MC-3DST-Documentation/blob/f1cf0089444595e60f0ada3ea67595d8f61473f2/README.md)
- Developer: [Wikipedia: New Nintendo 3DS](https://en.wikipedia.org/wiki/New_Nintendo_3DS), table of games; the publisher was Mojang

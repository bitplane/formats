---
id: g9b
name: "G9B"
also_known_as: []
kinds: ["raster"]
extensions: ["g9b"]
mime_types: []
platforms: ["MSX"]
developers: ["Team Bomba"]
first_released: "?2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "G9B"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["g9b"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# G9B

Pictures for the GFX9000, a video card for MSX computers. The format belongs to Team Bomba's GFX9k Library, which programs use to work with the card.

## How to recognise it

Files begin with `G9B` and the bytes `0B 00`.

Names other tools give it: `G9B graphics format bitmap`.

## Versions and variants

| Bits per pixel | Colours | Source |
|---|---|---|
| 2, 4 | 4 or 16, chosen freely | maker's description, RECOIL |
| 8 | 64 chosen freely, 256 fixed, or two kinds of packed colour (YJK, YUV) | maker's description, RECOIL |
| 16 | 32,768 | RECOIL |

Files can be plain or packed. The maker writes that a kind with 1 bit per pixel might come in a later version; none was found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: several depths, packed or not; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The G9B format](https://www.teambomba.net/g9b.html), by Team Bomba, the makers: all fields of the header, but not the packing.
- [GFX9k Library](http://www.teambomba.net/gfx9klib.html), the library that the format belongs to.

## Samples

- [g9bdemo.zip](http://www.teambomba.net/download/g9bdemo.zip)
- [dexvert samples: g9b](https://sembiance.com/fileFormatSamples/image/g9b/)

## Original software

- The [GFX9k Library](http://www.teambomba.net/gfx9klib.html) for MSX, by Team Bomba

## Related formats

- [MSX BASIC graphics](../m/msx-basic-graphics.md): plain files for the MSX's own video chip

## Technical specification

From the maker's description; the layout of the pixels and the packing are from RECOIL's source. Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `G9B` |
| 3 | 2 | length of the header from here on: 11. It can change in later versions |
| 5 | 1 | bits per pixel: 2, 4, 8 or 16 |
| 6 | 1 | kind of colour: 0 = with a palette, 64 = 256 fixed colours, 128 = YJK, 192 = YUV |
| 7 | 1 | number of colours in the palette, 0 if there is none |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 1 | 0 = plain, 1 = packed with Bitbuster |
| 13 | 3 | length of the pixel data |
| 16 | 3 × number of colours | palette: red, green and blue, one byte each, from 0 to 31 |
| then | | pixels |

Rows run from top to bottom. With 2 or 4 bits per pixel the highest bits are the pixel on the left.

- 256 fixed colours: `GGGRRRBB`, as in screen 8 of the MSX2.
- YJK: the same as in [MSX2 GL / SH](../m/msx2-gl-sh.md).
- YUV: also groups of four pixels, with the brightness Y in the highest 5 bits of each byte. The lowest 3 bits of the first and second byte are the low and the high half of V, those of the third and fourth of U, both signed. Red is Y + U, blue Y + V, and green (5 × Y − V − 2 × U) ÷ 4, rounded down and kept between 0 and 31 like the others.
- 16 bits: a 2-byte number with green in bits 10 to 14, red in bits 5 to 9 and blue in bits 0 to 4. The highest bit isn't used by RECOIL.

### Packing

This is what RECOIL does. Three bytes after the palette are skipped; judging by the later blocks, the last two are the length of the first block. Then come single bits, with whole bytes in between. For the bits a byte is taken whenever the last one is used up, and read from its highest bit down.

| Bit | What follows | Result |
|---|---|---|
| 0 | a byte | that byte |
| 1 | a length in bits, a byte D, and if D is 128 or more, 4 bits B | a copy of earlier output |

- Length: begin with 1. A 0 bit ends it. After a 1 bit, double the number and add the next bit. At the end add 1, so the shortest copy has 2 bytes.
- Distance back from the place of writing, in bytes: D + 1 if D is below 128, otherwise (D − 128) + 128 × B + 1. So 1 is the byte written last, and 2,048 is the furthest.
- If the length grows to 65,536, the block ends. RECOIL skips 2 bytes, the length of the next block, and takes a new byte for the bits.

## Open questions and notes

- The [Bitbuster unpacker in MSXgl](https://github.com/aoineko-fr/MSXgl/blob/2a9fffb5a02fc2e9a9fd00b228de2a047a5dbadd/engine/src/compress/bitbuster.c), a library for MSX programs, is for version 1.2 of the packer. It counts distances in the same way, but there the distance stands before the length, and the length is written differently. So a G9B file can't be unpacked with it. (A few later commits in the MSXgl repository are marked as written with an AI assistant.)
- Made for: MSX V9990 VDP

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/G9B), CC0
- [recoil: `recoil.fu` line 8298](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8298)
- [The G9B format](https://www.teambomba.net/g9b.html)
- [GFX9k Library](http://www.teambomba.net/gfx9klib.html)

---
id: westwood-cps
name: "Westwood CPS"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["cps", "cmp"]
mime_types: []
platforms: ["DOS", "Windows", "Amiga"]
developers: ["Westwood Studios"]
first_released: "1991"
date_basis: "estimate, with a sourced limit of <=1991"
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

# Westwood CPS

Pictures that fill a screen of 320 × 200 pixels, from games by Westwood Studios such as Eye of the Beholder, Dune II and Command & Conquer. Some hold a sheet of small figures instead of a scene.

## How to recognise it

There is no signature. The first two bytes give the size of the file. The two after them, from 0 to 4, tell how it is packed, and the unpacked size is 64,000 on the PC.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| `.cmp` | An older kind for A Nightmare on Elm Street and DragonStrike: 16 or 256 colours, with a shorter header and no palette | [ModdingWiki](https://moddingwiki.shikadi.net/wiki/Westwood_CMP_Format) |
| `.cps`, PC | 256 colours | [ModdingWiki](https://moddingwiki.shikadi.net/wiki/Westwood_CPS_Format) |
| `.cps`, Amiga | 32 colours; can have up to four palettes | as above |

## What opens it

| Program | What it can do |
|---|---|
| [Engie File Converter](https://github.com/Nyerguds/EngieFileConverter) (Windows) | reads and writes `.cps` in all its kinds |
| [ScummVM](https://www.scummvm.org/) | draws `.cps` pictures when it runs a game that has them |

The claims for these come from their source code. ModdingWiki also names XCC Mixer and Mix Manager, for the PC files with packing 4.

## Documentation

- [ModdingWiki: Westwood CPS Format](https://moddingwiki.shikadi.net/wiki/Westwood_CPS_Format)
- [ModdingWiki: Westwood CMP Format](https://moddingwiki.shikadi.net/wiki/Westwood_CMP_Format)
- Engie File Converter: [`FileImgWwCps.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Westwood/FileImgWwCps.cs) for the picture and [`WWCompression.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileData/Westwood/WWCompression.cs) for packing 4
- ScummVM: [`screen.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/kyra/graphics/screen.cpp), the functions `loadBitmap` and `decodeFrame`

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [Westwood SHP](../w/westwood-shp.md): small moving figures. Lands of Lore packs them in a CPS file
- [Westwood WSA](../w/westwood-wsa.md): animations from the same games
- [Westwood VCN](../w/westwood-vcn.md): the walls of dungeons, often packed in the same way

## Technical specification

From the ModdingWiki, checked against Engie File Converter. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of the file; for packing 0 and 4 without these two bytes |
| 2 | 2 | packing: 0 none, 1 and 2 LZW with 12 or 14 bits, 3 run lengths, 4 LCW, Westwood's own method |
| 4 | 4 | unpacked size |
| 8 | 2 | size of the palette, or 0 |
| 10 | | palette, then the packed picture |

**Pixels.** The unpacked size tells the kind of picture:

| Size | Picture |
|---|---|
| 64,000 | PC: 320 × 200, a byte per pixel |
| 40,000 | Amiga: five whole planes of 8,000 bytes |
| 40,064 | Amiga, Eye of the Beholder I: the same, and then a palette of 32 colours |

**Palette.** On the PC it has 768 bytes: 256 colours of three bytes, 0 to 63. On the Amiga a palette has 64 bytes: 32 colours of 2 bytes, high byte first, as 0RGB with 4 bits for each part. An Amiga file can have up to four. In most of these files each quarter of the picture, 160 × 96, has its own palette. Without a palette in the file, the colours come from another file of the game.

**Packing 1 and 2, LZW.** All codes have the same size, 12 or 14 bits, from the highest bit of each byte. 0 to 255 are plain bytes and the first new entry is 256; there is no code that clears the table. Each code after the first adds an entry: the bytes of the code before, and the first byte of this one. The readers differ at the end of the table: Engie File Converter stops adding just below the largest code, ScummVM earlier. Engie takes the code with all bits set as the end, ScummVM stops at the unpacked size.

**Packing 3, run lengths.** A code of 1 to 127 is followed by that many plain bytes. For a code of 128 to 255 the next byte is repeated 256 - code times. After a code of 0 come a 2-byte count and the byte to repeat. This count has the high byte first on the PC and the low byte first on the Amiga.

**Packing 4, LCW.** Copies are taken from the output made so far.

| Code | Meaning |
|---|---|
| 00 to 7F | copy ((code / 16) and 7) + 3 bytes; the low 4 bits and the next byte say how far back they are |
| 80 | end |
| 81 to BF | (code and 3F) plain bytes follow |
| C0 to FD | copy (code and 3F) + 3 bytes from the position in the next 2 bytes |
| FE | a 2-byte count, and a byte to repeat |
| FF | a 2-byte count, and the 2-byte position to copy from |

The codes are hexadecimal, and the numbers have the low byte first. Positions count from the start of the output. In later games a zero byte before the first code means that they count back from the present place.

**`.cmp`, the older kind.** The header is the size, 2 bytes, and a type, 1 byte. The size is two less than that of the file, and three less for type 4. For types 3 and 6 the unpacked size, 2 bytes, comes next.

| Type | Colours | Packing |
|---|---|---|
| 1 | 16 | run lengths, row by row |
| 2 | 16 | run lengths, down each column of two pixels |
| 3 | 256 | LZW, 12 bits |
| 4 | 256 | run lengths, row by row |
| 6 | 256 | LZW, 14 bits |

The 2-byte count of the run lengths has the low byte first in types 1 and 2, and the high byte first in type 4.

## Open questions and notes

- The date is that of Eye of the Beholder, the oldest game that the ModdingWiki names for `.cps`.

## Sources

- Date: <https://en.wikipedia.org/wiki/Eye_of_the_Beholder_(video_game)>
- [ModdingWiki: Westwood CPS Format](https://moddingwiki.shikadi.net/wiki/Westwood_CPS_Format)
- [ModdingWiki: Westwood CMP Format](https://moddingwiki.shikadi.net/wiki/Westwood_CMP_Format)

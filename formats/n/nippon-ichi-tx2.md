---
id: nippon-ichi-tx2
name: "TX2 and TXP textures (Nippon Ichi Software)"
also_known_as: ["TX2", "TXP"]
kinds: ["texture"]
extensions: ["tx2", "txp"]
mime_types: []
platforms: ["PlayStation 2", "PlayStation Portable", "Windows"]
developers: ["Nippon Ichi Software"]
first_released: "<=2004"
date_basis: "sourced limit: the year of a game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# TX2 and TXP textures (Nippon Ichi Software)

The textures and sprites of games by Nippon Ichi Software. TX2 comes from Phantom Brave on the PlayStation 2 and lives on in the PC versions of Disgaea. TXP is its sister on the PlayStation Portable, with almost the same header.

## How to recognise it

There is no signature. The third number of two bytes is the kind, for example 16 or 256. The two bytes after it are the powers of two of width and height.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Disgaea tools by ProgSys](https://github.com/ProgSys/pg_disatools) (Windows) | shows, exports and makes TX2 from the PC versions |
| [Scarlet](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/TX2.cs) (Windows) | converts TX2 and TXP to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Disgaea tools, wiki page on textures](https://github.com/ProgSys/pg_disatools/wiki/Textures) and [`PG_TX2.cpp`](https://github.com/ProgSys/pg_disatools/blob/ffee2fc63a6341822b8320ba219757fb4339deac/src/modules/Disa/Disa/fileformats/PG_TX2.cpp): TX2 on the PC
- [Scarlet, `TX2.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/TX2.cs): the PlayStation 2
- [Scarlet, `TXP.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/TXP.cs): the PlayStation Portable

## Samples

None recorded yet.

## Original software

- [Phantom Brave, prototype of 10 June 2004](https://archive.org/details/PhantomBraveJun102004prototype) (PlayStation 2)
- [Phantom Brave, prototype of 25 June 2004](https://archive.org/details/PhantomBraveJun252004prototype) (PlayStation 2)
- [Disgaea 2, prototype of 26 June 2006](https://archive.org/details/Disgaea2CursedMemoriesJun262006prototype) (PlayStation 2)
- [Disgaea 2: Dark Hero Days](https://archive.org/details/disgaea-2-dark-hero-days) (PlayStation Portable)

None of them was opened for this page.

## Related formats

- [TXF texture (Disgaea 4)](../n/nippon-ichi-txf.md) and [NMT texture (nismultitexform)](../n/nippon-ichi-nmt.md): later textures by the same maker
- [Bandai Namco TXP texture package (NSTP, VTXP)](../b/bandai-namco-txp.md): other files with the ending `.txp`

## Technical specification

Numbers have two bytes, low byte first. The header has 16 bytes.

| Offset | TX2 | TXP |
|---|---|---|
| 0x00 | width | width |
| 0x02 | height | height |
| 0x04 | kind | number of colours: 16 or 256 |
| 0x06 | power of two of width and of height, 1 byte each | not known |
| 0x08 | colours in a palette | colours stored in a palette |
| 0x0A | number of palettes | number of palettes |
| 0x0C | 4 bytes, on the PC 0x00010000 | 2 bytes: other than 0 if the pixels are in the order of the graphics chip. Then 2 not known |

The palettes follow with 4 bytes for a colour, and then the pixels.

Kinds of TX2 on the PC:

| Kind | Pixels |
|---|---|
| 0 | DXT1 |
| 1 | DXT4 |
| 2 | DXT5 |
| 3 | 32 bits: blue, green, red, alpha |
| 4 | as 3, for fonts, with a fixed palette of 16 |
| 16, 17 | 4 bits with a palette. The low half of a byte is the left pixel |
| 256, 257 | 8 bits with a palette |

The colours of a palette are blue, green, red, alpha in kinds 16 and 256, and red, green, blue, alpha in 17 and 257.

On the PlayStation 2 the colours are red, green, blue, alpha, with alpha from 0 to 128. A palette of 256 colours is stored in the order of the console: in each group of 32 colours the second and the third 8 have changed places. On the PlayStation Portable the colours are red, green, blue, alpha.

## Open questions and notes

- The PC program checks a bit of the number at 0x0C. It says that the palettes are already in the order of the PC, and the game stops if it isn't set (from a remark in the code of the Disgaea tools).

## Sources

- Date: [Wikipedia, Phantom Brave](https://en.wikipedia.org/wiki/Phantom_Brave): the game came out in 2004. The format may be older
- [Disgaea tools, wiki page on textures](https://github.com/ProgSys/pg_disatools/wiki/Textures)
- [`PG_TX2.cpp`](https://github.com/ProgSys/pg_disatools/blob/ffee2fc63a6341822b8320ba219757fb4339deac/src/modules/Disa/Disa/fileformats/PG_TX2.cpp)
- [Scarlet, `TX2.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/TX2.cs)
- [Scarlet, `TXP.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/TXP.cs)

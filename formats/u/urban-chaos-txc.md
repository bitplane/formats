---
id: urban-chaos-txc
name: "Urban Chaos TXC textures"
also_known_as: ["Mucky Foot texture clump"]
kinds: ["texture"]
extensions: ["txc"]
mime_types: []
platforms: ["Windows"]
developers: ["Mucky Foot Productions"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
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

# Urban Chaos TXC textures

All textures of the game Urban Chaos in one file. The source code of the game was published later, so the format can be described from the program that wrote it. The program changes TGA pictures to 16 bits per pixel and collects them here. A texture with few colours is packed: it gets a palette and only as many bits per pixel as it needs.

## How to recognise it

There is no signature for the whole file. A packed texture starts with FF FF (hexadecimal).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.txc` files and shows the textures |
| [UCTxcTools](https://github.com/Fire-Head/UCTxcTools) | takes the textures out and turns them into TGA files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_TXC_TXCTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TXC_TXCTEX.java) and [`Plugin_TXC`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TXC.java)
- UCTxcTools: [`main.cpp`](https://github.com/Fire-Head/UCTxcTools/blob/b28bd2c5ecec797bd5f26d66d23947bb457869df/tex2tga/main.cpp)
- Mucky Foot: [`Tga.cpp`](https://github.com/dizzy2003/MuckyFoot-UrbanChaos/blob/81aa5cfe18ef7fe2d1b1f9911bd33a47c22d5390/fallen/DDLibrary/Source/Tga.cpp), the source code of the game: writes and reads the textures
- Mucky Foot: [`FileClump.cpp`](https://github.com/dizzy2003/MuckyFoot-UrbanChaos/blob/81aa5cfe18ef7fe2d1b1f9911bd33a47c22d5390/fallen/DDLibrary/Source/FileClump.cpp): the file around them

## Samples

None recorded yet.

## Original software

- [Urban Chaos](https://archive.org/details/urban-chaos), Mucky Foot Productions, 1999, Windows, disc image
- [Urban Chaos, Beta 2](https://archive.org/details/redump-id-99177), Windows, European, disc image
- [Source of the game](https://github.com/dizzy2003/MuckyFoot-UrbanChaos/tree/81aa5cfe18ef7fe2d1b1f9911bd33a47c22d5390), published later, with the editor

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**File.** The number n of places for textures (4 bytes), then n places in the file, then n lengths, 4 bytes each. A place of 0 means that there is no texture with this number. The textures follow in the order in which the game loaded them.

**Texture.** Each value has 2 bytes:

| Packed | Not packed | Meaning |
|---|---|---|
| 0 | | FFFF (hexadecimal) |
| 2 | 0 | 1 with opacity, 0 without |
| 4 | 2 | width |
| 6 | 4 | height |
| 8 | | number of colours |
| 10 | | the colours, 2 bytes each, then the pixels |
| | 6 | the pixels, 2 bytes each |

**Colours.** Without opacity: blue in bits 0 to 4, green in 5 to 10, red in 11 to 15. With opacity: blue in bits 0 to 3, green in 4 to 7, red in 8 to 11, opacity in 12 to 15. The colours are in the order in which they first come up in the picture.

**Packed pixels.** A pixel is the number of its colour. It has 1 bit for up to 2 colours, 2 bits for up to 4, 3 bits for up to 8 and so on. The bits fill numbers of 16 bits from the highest bit down. A pixel can start in one number and end in the next. A new row starts without a gap. The top row comes first.

The game packs a texture only if this makes it smaller.

## Open questions and notes

- Game Extractor and UCTxcTools read only packed textures. The game's own code also reads the others.
- UCTxcTools calls the lowest bits red, but writes them where a TGA file has blue. So all three agree.

## Sources

- Date: <https://en.wikipedia.org/wiki/Urban_Chaos>
- [`Viewer_TXC_TXCTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TXC_TXCTEX.java)
- [`Plugin_TXC`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TXC.java)
- [`main.cpp`](https://github.com/Fire-Head/UCTxcTools/blob/b28bd2c5ecec797bd5f26d66d23947bb457869df/tex2tga/main.cpp)
- [`Tga.cpp`](https://github.com/dizzy2003/MuckyFoot-UrbanChaos/blob/81aa5cfe18ef7fe2d1b1f9911bd33a47c22d5390/fallen/DDLibrary/Source/Tga.cpp)
- [`FileClump.cpp`](https://github.com/dizzy2003/MuckyFoot-UrbanChaos/blob/81aa5cfe18ef7fe2d1b1f9911bd33a47c22d5390/fallen/DDLibrary/Source/FileClump.cpp)

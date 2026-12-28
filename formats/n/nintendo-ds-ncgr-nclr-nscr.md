---
id: nintendo-ds-ncgr-nclr-nscr
name: "Nintendo DS NCGR / NCLR / NSCR"
also_known_as: ["Nitro Character Graphics", "Nitro Color Palette", "Nitro Screen"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["ncgr", "ncbr", "nclr", "ncpr", "nscr"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Nintendo"]
first_released: "2004"
date_basis: "sourced limit: the year the console came out"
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

# Nintendo DS NCGR / NCLR / NSCR

Three files that together make a picture in a Nintendo DS game. `NCGR` has the tiles, `NCLR` has the colours, and `NSCR` says which tile goes where on the screen. They belong to Nintendo's development system for the DS, called Nitro.

## How to recognise it

The letters of the name are written backwards:

| Extension | Signature |
|---|---|
| `.ncgr` | `RGCN` |
| `.nclr` | `RLCN`. `RPCN` for `.ncpr` |
| `.nscr` | `RCSN` |

## Versions and variants

- NitroPaint also lists the ending `ncbr` for tiles. It knows only the mark `RGCN`, so these files should look the same inside. The name may be for files whose pixels aren't in tiles; the source doesn't say.
- `NCPR` is a form of the colour file that NitroPaint reads like the usual one.
- The files before the last conversion (`NCG`, `NCL`, `NSC`) are other formats: see [NITRO-CHARACTER files](../n/nintendo-ds-nccg.md).

## What opens it

| Program | What it does |
|---|---|
| [NitroPaint](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/README.md) (Windows, C) | opens, edits and writes all three |
| [Tinke](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/README.md) (Windows, C#) | shows and changes all three. The program is no longer maintained |
| [RanseiLink](https://github.com/Deijin27/RanseiLink/blob/308d9889cbd850ee776e4a0f9b46fb39c52ed73b/RanseiLink.Core/Graphics/Nitro/NCGR.cs) (C#) | reads and writes them for one game, Pokémon Conquest |
| wuimg | shows all three. For a picture it looks for the matching files with the same name |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Nintendo Nitro Binary](https://ds-pokemon-hacking.github.io/docs/universal/resources/nitro/), DS Pokémon Hacking: the header that all these files share
- [GBATEK: DS Files - 2D Video](https://problemkaputt.de/gbatek-ds-files-2d-video.htm): the layout of the blocks
- NitroPaint: [`NitroPalette.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroPalette.c), [`NitroCharacter.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroCharacter.c) and [`NitroScreen.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroScreen.c)
- RanseiLink: [`NCGR.cs`](https://github.com/Deijin27/RanseiLink/blob/308d9889cbd850ee776e4a0f9b46fb39c52ed73b/RanseiLink.Core/Graphics/Nitro/NCGR.cs) and [`NCLR.cs`](https://github.com/Deijin27/RanseiLink/blob/308d9889cbd850ee776e4a0f9b46fb39c52ed73b/RanseiLink.Core/Graphics/Nitro/NCLR.cs)

## Samples

None recorded yet.

## Original software

- The converters of Nintendo's development system for the DS

## Related formats

- [NES CHR](../n/nes-chr.md): tiles for an older Nintendo console
- [Nintendo DS cells and cell animations (NCER, NANR)](../n/nintendo-ds-ncer-nanr.md): sprites put together from these tiles
- [Nintendo DS bare graphics files (NTFT, NBFC, NBFS)](../n/nintendo-ds-ntft.md) and [NSBTX](../n/nintendo-ds-nsbtx.md): textures for the same console

## Technical specification

All numbers have the low byte first.

**Head of every file** (16 bytes)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark, written backwards |
| 4 | 2 | byte order, FEFF |
| 6 | 2 | version: 0100 for `NCLR` and `NSCR`, 0101 for `NCGR` (hexadecimal) |
| 8 | 4 | length of the file |
| 12 | 2 | length of this head, 16 |
| 14 | 2 | number of blocks |

Each block has a mark of 4 bytes, its length with these 8 bytes (4 bytes), and its data. Offsets below count from the start of the data. Files of older versions of the converters count block lengths without the 8 bytes.

**Colours (`NCLR`, block `TTLP`)**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 3 = tiles with 4 bits a pixel, 4 = with 8 bits |
| 4 | 4 | 1 = extended palettes: up to 16 sets of 256 colours |
| 8 | 4 | bytes of colours |
| 12 | 4 | offset of the colours, 16 |
| 16 | | colours of 2 bytes, 5 bits each, red lowest |

A second block `PMCP` is there when the converter left out unused palettes. It has the number of palettes (2 bytes), BEEF (2), the offset 8 (4), and then for each stored palette its number in the full set (2 bytes each). In such a file the count of colour bytes may be wrong: NitroPaint knows of files where it is the full size minus the stored size.

**Tiles (`NCGR`, block `RAHC`)**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | height in tiles, or FFFF |
| 2 | 2 | width in tiles, or FFFF |
| 4 | 4 | 3 = 4 bits a pixel, 4 = 8 bits |
| 8 | 4 | how sprites count their tiles: 0 = as a flat sheet; 10, 100010, 200010 and 300010 (hexadecimal) = one after the other, with 32, 64, 128 and 256 KB in reach |
| 12 | 4 | lowest byte 1 = the pixels aren't in tiles, but in rows over the whole width. The next byte is 1 for tiles that a game loads piece by piece |
| 16 | 4 | bytes of pixels |
| 20 | 4 | offset of the pixels, 24 |
| 24 | | pixels |

A tile has 8×8 pixels, row by row. With 4 bits the left pixel is in the low half of the byte. A second block `SOPC` can repeat the width and height: 4 zero bytes, the width (2) and the height (2).

GBATEK reads the height as the size in kilobytes. With the usual width of 32 tiles and 4 bits a pixel this is the same number.

**Map (`NSCR`, block `NRCS`)**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width in pixels |
| 2 | 2 | height in pixels |
| 4 | 2 | colours: 0 = 16 sets of 16, 1 = one set of 256, 2 = 16 sets of 256 |
| 6 | 2 | kind: 0 = normal, 1 = turnable with 1 byte an entry, 2 = turnable with 2 bytes an entry |
| 8 | 4 | bytes of entries |
| 12 | | entries |

An entry of 2 bytes has the number of the tile in the low 10 bits, then a bit for mirroring left to right, a bit for upside down, and the number of the colour set in the top 4 bits. A normal map larger than 32×32 tiles is stored as panels of 32×32 tiles, from left to right and then down. The turnable kinds are stored row by row over the whole width.

## Open questions and notes

- Three formats share this page. The date is the year in which the console came out.
- Not checked: a list of file endings names a graphics file of the Nintendo DS with the ending `.nbgr`. It may be a slip for `.ncgr`.

## Sources

- Date: <https://en.wikipedia.org/wiki/Nintendo_DS>
- [wuimg: `nds.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/nds.c)
- [wuimg: `FORMATS.txt`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/FORMATS.txt)
- <https://ds-pokemon-hacking.github.io/docs/universal/resources/nitro/>
- [GBATEK: DS Files - 2D Video](https://problemkaputt.de/gbatek-ds-files-2d-video.htm)
- [NitroPaint: `README.md`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/README.md)
- NitroPaint: [`NitroPalette.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroPalette.c), [`NitroCharacter.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroCharacter.c) and [`NitroScreen.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroScreen.c)
- [Tinke: `README.md`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/README.md)
- RanseiLink: [`NCGR.cs`](https://github.com/Deijin27/RanseiLink/blob/308d9889cbd850ee776e4a0f9b46fb39c52ed73b/RanseiLink.Core/Graphics/Nitro/NCGR.cs) and [`NCLR.cs`](https://github.com/Deijin27/RanseiLink/blob/308d9889cbd850ee776e4a0f9b46fb39c52ed73b/RanseiLink.Core/Graphics/Nitro/NCLR.cs)

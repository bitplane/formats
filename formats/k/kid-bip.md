---
id: kid-bip
name: "KID BIP picture"
also_known_as: ["BIP"]
kinds: ["raster"]
extensions: ["bip"]
mime_types: []
platforms: ["PlayStation 2", "PlayStation Portable", "Xbox"]
developers: ["KID"]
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
needs: ["date", "samples", "documentation"]
---

# KID BIP picture

The picture file of console visual novels made with the engine of the Japanese company KID: backgrounds and figures, cut into tiles.

## How to recognise it

There is no text at the start. The first u32 (low byte first) is 5 or 10, the number of u32 values in the header. In packed files the first u32 is the unpacked size, and the header comes after unpacking. A file whose tiles are PNG pictures holds the text `PNGFILE2` once for each tile, and `EMUARC__` once before them.

## Versions and variants

| Kind | Where the pixels are |
|---|---|
| sheet, with palette | in one sheet 512 pixels wide, one byte for each pixel |
| sheet, without palette | in one sheet 512 pixels wide, four bytes for each pixel |
| PNG tiles | each tile is a PNG picture behind a header of 124 bytes |

Any of them may be packed with LZSS as a whole.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds with a sheet and the kind with PNG tiles, packed or not; of a file with several pictures it takes the first |
| [kidfile](https://github.com/malucard/kidfile) | decodes both kinds, with all the pictures in a file |
| [CrySirror](https://github.com/xmoezzz/CrySirror) | decodes both kinds. Its repository has files for Claude (`CLAUDE.md`), and some commits are marked as written with it |
| [afs_bip_t2p](https://github.com/Kerisa/ExtractGames) | takes the PNG tiles out and joins them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `Cri/ImageBIP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cri/ImageBIP.cs): the kind with PNG tiles
- [GARbro, `Kid/ImageBIP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kid/ImageBIP.cs): the kinds with a sheet
- [GARbro, `Kid/ImageBIParc.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kid/ImageBIParc.cs): the packed file
- [kidfile, `bip.rs`](https://github.com/malucard/kidfile/blob/5e8d31ce89a42f5ae6f4007840dfd8620061359b/kidfile/src/image_formats/bip.rs): both kinds, with remarks on the borders of the tiles
- [CrySirror, `tiles.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-kid/src/tiles.rs) and [`bip.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-kid/src/bip.rs): the sheet and the PNG tiles
- [Notes for a translation of Remember11, `png2bip_v2.py`](https://github.com/arsym-dev/Remember11-RPPA-Notes/blob/8a0e441a0343bccfc1c4346d3ce6dee6f5a17411/r11_tr/png2bip_v2.py): puts new PNG tiles into a file
- [GalgameReverse, `kid_psp_bip.py`](https://github.com/YuriSizuku/GalgameReverse/blob/f464b803ae344b7e09a429786977e0ff10a19be2/project/kid/src/kid_psp_bip.py): packs and unpacks the LZSS layer of PSP files

## Samples

None recorded yet.

## Original software

- [Ever17, Premium Edition](https://archive.org/details/ever-17-the-out-of-infinity-premium-edition), CyberFront, 2009, for the PlayStation Portable
- [Omoide ni Kawaru Kimi: Memories Off](https://archive.org/details/omoide-ni-kawaru-kimi-memories-off-psp), for the PlayStation Portable

None of them was opened for this page. No disc for the PlayStation 2 was found.

## Related formats

- [KID KLZ picture](../k/kid-klz.md), [LBG picture (PlayStation 2)](../p/playstation-2-lbg.md) and [KID PRT picture](../k/kid-prt.md): other pictures of the same company's games
- [PNG](../p/png.md): what the tiles of one kind are

## Technical specification

All numbers have the low byte first.

**Packing.** A packed file is a u32 with the unpacked size and then LZSS data. LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

**Header.** A u32 *n*, 5 or 10, and then the other values, so that the header has *n* u32 values in all:

| Value | Meaning |
|---|---|
| 1 and following | place of a picture's list of tiles; 1 list when *n* is 5, up to 5 when it is 10 |
| second to last | place of the palette |
| last | place of the pixels |

With 10 values, a list that is not used has the place of the palette (from CrySirror).

**List of tiles.** 12 bytes, then one record for each tile:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of tiles |
| 2 | 2 | 1 = the picture has a palette, 0 = it has none |
| 4 | 4 | not known; 0 |
| 8 | 2 | width of the picture |
| 10 | 2 | height |

The first u16 of a record is its length in u32 values, and it tells the two kinds apart.

**Records of 2 values: a sheet.**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 2 |
| 2 | 2 | number of the first cell in the sheet |
| 4 | 1 | column in the picture, in cells |
| 5 | 1 | row in the picture, in cells |
| 6 | 1 | cells across |
| 7 | 1 | cells down |

The sheet is 512 pixels wide and is cut into square cells, counted from left to right and then down. A record takes a run of cells and lays them out as a block. A cell can have a border, one pixel wide on each side, that repeats the edge of the next cell and is not drawn:

| Cell in the sheet | Part that is drawn |
|---|---|
| 32 x 32 | 30 x 30 |
| 16 x 16 | 16 x 16 |
| 16 x 16 | 14 x 14 |

The file doesn't say which of these it uses. CrySirror takes the one whose cells cover the picture exactly; kidfile takes 30 x 30 for pictures with a palette, tries 16 x 16 for the others, and changes to 14 x 14 when the tiles go too far past the edge; GARbro decides from the size of the file.

A file can hold several pictures; kidfile takes their palettes one after another, 1,024 bytes each. With a palette a pixel is one byte. The palette has 256 entries of R, G, B, alpha. Without one a pixel is R, G, B, alpha. In files for the PlayStation 2 an alpha of 128 is solid, so the value has to be doubled.

**Records of 7 values: PNG tiles.**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 7 |
| 2 | 6 | not known; 0 |
| 8 | 2 | left edge in the picture |
| 10 | 2 | top edge |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | 4 | not known |
| 20 | 4 | width and height of a picture, two bytes each: for kidfile the whole picture, for CrySirror the size before it is scaled |
| 24 | 4 | place of the tile, counted from the place of the pixels plus 8 (the length of `EMUARC__`) |

A tile has a header of 124 bytes and then a PNG file:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `PNGFILE2` |
| 24 | 4 | length of the tile with this header |
| 28 | 64 | name, filled up with zeroes (from CrySirror) |
| 104 | 4 | not 0 = the alpha values are used |
| 108 | 4 | shift to the right |
| 112 | 4 | shift down |

Red and blue are exchanged in the PNG, and an alpha of 128 is solid.

## Open questions and notes

- The size of the cells is a guess in every reader. A file whose tiles fit two of the three sizes could be read wrongly.
- GARbro calls the kind with PNG tiles a PlayStation 2 format and keeps it with the files of CRI MiddleWare. Its other reader, for the sheet, stands with KID.

## Sources

- Date: no source
- [GARbro, `Cri/ImageBIP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cri/ImageBIP.cs)
- [GARbro, `Kid/ImageBIP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kid/ImageBIP.cs)
- [GARbro, `Kid/ImageBIParc.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kid/ImageBIParc.cs)
- [kidfile, `bip.rs`](https://github.com/malucard/kidfile/blob/5e8d31ce89a42f5ae6f4007840dfd8620061359b/kidfile/src/image_formats/bip.rs)
- [CrySirror, `tiles.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-kid/src/tiles.rs)
- [`bip.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-kid/src/bip.rs)
- [Notes for a translation of Remember11, `png2bip_v2.py`](https://github.com/arsym-dev/Remember11-RPPA-Notes/blob/8a0e441a0343bccfc1c4346d3ce6dee6f5a17411/r11_tr/png2bip_v2.py)
- [GalgameReverse, `kid_psp_bip.py`](https://github.com/YuriSizuku/GalgameReverse/blob/f464b803ae344b7e09a429786977e0ff10a19be2/project/kid/src/kid_psp_bip.py)

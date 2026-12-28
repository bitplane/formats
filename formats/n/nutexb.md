---
id: nutexb
name: "NUTEXB texture"
also_known_as: ["NUTEXB", "Namco texture for the Nintendo Switch"]
kinds: ["texture"]
extensions: ["nutexb"]
mime_types: []
platforms: ["Nintendo Switch"]
developers: ["Bandai Namco Studios"]
first_released: "<=2018"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# NUTEXB texture

A texture from Super Smash Bros. Ultimate and some other games on the Nintendo Switch. The pixels come first in the order the graphics chip wants them, and the description stands at the end of the file.

## How to recognise it

Look at the end of the file. The last 8 bytes are ` XET` (with a space) and a version. The tag ` XNT` is 112 bytes before the end.

## Versions and variants

None recorded. The version at the end is 1.2 in Switch Toolbox.

## What opens it

| Program | What it does |
|---|---|
| [nutexb](https://github.com/jam1garner/nutexb/blob/7db7c08bb4ac5a54c00a56944c55264bfc44b0ee/nutexb/src/lib.rs) | a library and a command line program that read and write the format, from and to DDS and common pictures |
| [Switch Toolbox](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Texture/NUTEXB.cs) | shows, exports and replaces the texture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [nutexb, `lib.rs`](https://github.com/jam1garner/nutexb/blob/7db7c08bb4ac5a54c00a56944c55264bfc44b0ee/nutexb/src/lib.rs): the layout and the list of pixel formats
- [tegra_swizzle, `swizzle.rs`](https://github.com/ScanMountGoat/tegra_swizzle/blob/d7ed318ce233a4d557d4a2f207ed5dc04ed813c0/src/swizzle.rs) and [`blockheight.rs`](https://github.com/ScanMountGoat/tegra_swizzle/blob/d7ed318ce233a4d557d4a2f207ed5dc04ed813c0/src/blockheight.rs): the order of the bytes
- [Switch Toolbox, `NUTEXB.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Texture/NUTEXB.cs): a second reader

## Samples

None recorded yet.

## Original software

- [Super Smash Bros. Ultimate](https://archive.org/details/super-smash-bros.-ultimate_202606): the game for the Nintendo Switch

No demo was found.

## Related formats

[DirectDraw Surface](../d/directdraw-surface.md) can hold every pixel format of this one.

## Technical specification

All numbers have the low byte first. The parts of the file in order:

1. the pixels of all layers and mipmaps
2. for each layer 64 bytes: the size of each mipmap with 4 bytes, before the reordering, and zeros up to 64 bytes
3. 112 bytes of description.

| Offset in the description | Size | Meaning |
|---|---|---|
| 0 | 4 | ` XNT` |
| 4 | 64 | name, ended and filled up with zeros |
| 68 | 4 | width |
| 72 | 4 | height |
| 76 | 4 | depth, 1 for flat pictures |
| 80 | 4 | pixel format |
| 84 | 4 | not known |
| 88 | 4 | number of mipmaps, 1 when there is only the full picture |
| 92 | 4 | 0x1000 when the pixels are reordered, 0 when they aren't |
| 96 | 4 | number of layers, 6 for a cube map |
| 100 | 4 | length of the first part |
| 104 | 4 | ` XET` |
| 108 | 4 | version, two numbers of 2 bytes |

| Number | Pixel format |
|---|---|
| 0x0100 | R8 |
| 0x0400, 0x0405 | red, green, blue, alpha, one byte each; the second one is sRGB |
| 0x0434 | the same four as 32-bit floating-point numbers |
| 0x0450, 0x0455 | blue, green, red, alpha; sRGB |
| 0x0480, 0x0485 | BC1; sRGB |
| 0x0490, 0x0495 | BC2; sRGB |
| 0x04A0, 0x04A5 | BC3; sRGB |
| 0x0180, 0x0185 | BC4 without and with sign |
| 0x0280, 0x0285 | BC5 without and with sign |
| 0x04D7, 0x04D8 | BC6 without and with sign |
| 0x04E0, 0x04E5 | BC7; sRGB |

**Order of the bytes.** The picture is cut into fields of 64 bytes by 8 rows, 512 bytes each. For BC formats a "row" is a row of 4 × 4 blocks. The byte at place x (0 to 63) in row y (0 to 7) of a field is found at

`(x / 32) × 256 + (y / 2) × 64 + ((x mod 32) / 16) × 32 + (y mod 2) × 16 + (x mod 16)`

with all divisions rounded down. Fields are stacked into columns of 1, 2, 4, 8 or 16 fields. The columns go from left to right, then the next row of columns follows. The picture is filled up to whole columns.

The file doesn't say how many fields a column has. It comes from the height h in rows: with h + h / 2 the number is 16 from 128 up, 8 from 64, 4 from 32, 2 from 16, and 1 below that. For a mipmap the number is halved as long as its rows fit in half the column.

Each layer has all its mipmaps, the full picture first. When there are several layers, each one is filled up before the next one starts; `surface.rs` of the same library has the rule.

## Open questions and notes

- Switch Toolbox takes the number at offset 92 as an alignment. The nutexb library found that 0x1000 goes with reordered pixels.
- Volume textures also stack fields in depth. See `swizzle.rs` for that.

## Sources

- Date: [Wikipedia, Super Smash Bros. Ultimate](https://en.wikipedia.org/wiki/Super_Smash_Bros._Ultimate): the game came out in December 2018. The format is at least as old
- [nutexb, `lib.rs`](https://github.com/jam1garner/nutexb/blob/7db7c08bb4ac5a54c00a56944c55264bfc44b0ee/nutexb/src/lib.rs)
- [tegra_swizzle, `swizzle.rs`](https://github.com/ScanMountGoat/tegra_swizzle/blob/d7ed318ce233a4d557d4a2f207ed5dc04ed813c0/src/swizzle.rs)
- [`blockheight.rs`](https://github.com/ScanMountGoat/tegra_swizzle/blob/d7ed318ce233a4d557d4a2f207ed5dc04ed813c0/src/blockheight.rs)
- [Switch Toolbox, `NUTEXB.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Texture/NUTEXB.cs)

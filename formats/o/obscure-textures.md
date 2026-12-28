---
id: obscure-textures
name: "Obscure textures (DIC, DIP, XBR, HVI, HVT)"
also_known_as: []
kinds: ["texture"]
extensions: ["dic", "dip", "xbr", "hvi", "hvt"]
mime_types: []
platforms: ["Windows", "Xbox", "PlayStation 2", "PlayStation Portable", "Wii", "PlayStation 3", "Xbox 360"]
developers: ["Hydravision Entertainment", "Mighty Rocket Studio"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the first game"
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

# Obscure textures (DIC, DIP, XBR, HVI, HVT)

Textures of the horror games ObsCure and ObsCure II and of the later Final Exam. Each console has its own kind of file. `.dic`, `.dip` and `.xbr` hold many textures with names, `.hvi` and `.hvt` one.

## How to recognise it

Only two kinds have a mark: `HVI ` with the low byte first, and ` IVH` with the high byte first. A `.hvt` file of Final Exam has `HEAD` at 0x0C, and one of ObsCure for the Wii has not. The others start with the number of textures.

## Versions and variants

| Ending | Console | Number order | Pixels |
|---|---|---|---|
| `.dic` | Windows | high byte first | plain, 16 or 32 bits |
| `.dip` | Windows, first game | low byte first | the same |
| `.xbr` | Xbox, first game | low byte first | 16 or 32 bits, mixed order |
| `.dic` | PlayStation Portable | low byte first | palette or 32 bits, in blocks |
| `.dic` | PlayStation 2 | low byte first | a texture dictionary of RenderWare |
| `.dic` | Wii | high byte first | kinds of the console |
| `.hvi` | PlayStation 2 and Portable | low byte first | 256 colours |
| `.hvt` | Wii | high byte first | kinds of the console |
| `.hvt` | Final Exam for Windows, PlayStation 3, Xbox 360 | low for Windows, high for the others | 32 bits or DXT |

## What opens it

| Program | What it does |
|---|---|
| [Obscure-Explorer](https://github.com/Kapie77/Obscure-Explorer) | shows the textures of all kinds |
| [ObsCure-Texture-Editor](https://github.com/HeitorSpectre/ObsCure-Texture-Editor) | shows and changes many of them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Obscure-Explorer, [`dic.rs`](https://github.com/Kapie77/Obscure-Explorer/blob/e9d88293a1a3e3ebe9fcf3a427c359745059d9c9/crates/textures/src/dic.rs), [`xbox.rs`](https://github.com/Kapie77/Obscure-Explorer/blob/e9d88293a1a3e3ebe9fcf3a427c359745059d9c9/crates/textures/src/xbox.rs), [`psp.rs`](https://github.com/Kapie77/Obscure-Explorer/blob/e9d88293a1a3e3ebe9fcf3a427c359745059d9c9/crates/textures/src/psp.rs), [`wii.rs`](https://github.com/Kapie77/Obscure-Explorer/blob/e9d88293a1a3e3ebe9fcf3a427c359745059d9c9/crates/textures/src/wii.rs), [`hvi.rs`](https://github.com/Kapie77/Obscure-Explorer/blob/e9d88293a1a3e3ebe9fcf3a427c359745059d9c9/crates/textures/src/hvi.rs) and [`finalexam.rs`](https://github.com/Kapie77/Obscure-Explorer/blob/e9d88293a1a3e3ebe9fcf3a427c359745059d9c9/crates/textures/src/finalexam.rs)
- ObsCure-Texture-Editor, [`DicFile.cs`](https://github.com/HeitorSpectre/ObsCure-Texture-Editor/blob/3da9edf2bfb69176cc264b31d583059b1a84f453/DicFile.cs), [`HviFile.cs`](https://github.com/HeitorSpectre/ObsCure-Texture-Editor/blob/3da9edf2bfb69176cc264b31d583059b1a84f453/HviFile.cs), [`HvtFile.cs`](https://github.com/HeitorSpectre/ObsCure-Texture-Editor/blob/3da9edf2bfb69176cc264b31d583059b1a84f453/HvtFile.cs) and [`FinalExamHvt.cs`](https://github.com/HeitorSpectre/ObsCure-Texture-Editor/blob/3da9edf2bfb69176cc264b31d583059b1a84f453/FinalExamHvt.cs)

## Samples

None recorded yet.

## Original software

- [Final Exam, demo](https://store.steampowered.com/app/237130), Windows, at Steam, 2013
- [Final Exam](https://store.steampowered.com/app/233190), Windows, at Steam, 2013
- [Obscure](https://store.steampowered.com/app/254460), Windows, at Steam
- [Obscure II](https://store.steampowered.com/app/254480), Windows, at Steam
- [ObsCure](https://archive.org/details/obscure-cn-2006-win-1.0), Windows, 2006, Chinese
- [Obscure II](https://archive.org/details/obscure-ii.-pl), Windows, 2008, Polish
- [ObsCure](https://archive.org/details/ObsCure_USA), USA
- [Obscure: The Aftermath](https://archive.org/details/obscure-the-aftermath-usa), PlayStation 2, 2008, USA

## Related formats

- [Nintendo Wii TPL](../n/nintendo-wii-tpl.md): describes the kinds of texture of the Wii
- [RenderWare TXD](../r/renderware-txd.md): the `.dic` files on the PlayStation 2

## Technical specification

**Windows, `.dic` and `.dip`.** A `.dip` file has 4 more bytes in front. All numbers have 4 bytes. First comes the number of textures. Then for each: 4 bytes to skip, the length of the name, the name, the number of mipmaps, a mark for opacity, a mark for opacity of one bit, width, height and kind. After that come the mipmaps, largest first, each with its size in front. The pixels have the low byte first in both files.

| Kind | Pixel |
|---|---|
| 21 | 32 bits: blue, green, red, opacity |
| 23 | 16 bits: 5 red, 6 green, 5 blue |
| 25 | 16 bits: 1 opacity, 5 red, 5 green, 5 blue |

**Xbox, `.xbr`.** Three numbers: the size of the table, the size of the file and the place of the pixels. The table follows at 0x0C, with 20 bytes for each texture. In them, the number at 4 is the place of the pixels, counted from the start of all pixels, and the one at 12 describes the picture: bits 8 to 15 are the kind (2 is 1555, 5 is 565, 6 is 32 bits in the order blue, green, red, opacity), bits 16 to 19 the number of mipmaps, bits 20 to 23 the width and bits 24 to 27 the height, both as powers of two. After the table come (number of textures + 2) × 8 + 4 bytes to skip and then the names, each ending with 0. The place of a pixel is made by mixing the bits of x and y, beginning with the lowest bit of x. When the smaller side has no more bits, the rest of the other follow.

**PlayStation Portable, `.dic`.** The number of textures (4 bytes), then for each:

| Size | Meaning |
|---|---|
| 4 | length of the name |
| … | name |
| 2 | width |
| 2 | height |
| 2 | not used by the reader |
| 1 | bits for a pixel: 4, 8 or 32 |
| 5 | not used by the reader |
| 4 | size of the palette in bytes |
| … | palette, 4 bytes for a colour: red, green, blue, opacity |
| 4 | not used by the reader |
| … | pixels |

With 32 bits there is no palette. The pixels are in blocks of 16 bytes by 8 rows, left to right and then down. With 4 bits the pixel on the left is in the low half of the byte.

**Wii, `.dic`.** The number of textures (4 bytes) and 3 more bytes. Then for each: the length of the name (1 byte), the name, width (4), height (4), 8 bytes, the kind (4), 4 bytes, the size of the pixels (4) and the pixels. The kinds are those of the console: 1 I8, 3 IA8, 5 RGB5A3, 6 RGBA8, 8 C4, 9 C8, 14 CMPR. After the pixels of kinds 8 and 9 come the number of colours (4 bytes), the kind of the palette, 4 bytes too (0 IA8, 1 RGB565, 2 RGB5A3), its size (4) and the palette. The reader then searches up to 4096 bytes for the next texture that makes sense, so something between them isn't known.

**`.hvi`.** `HVI ` at 0, width at 0x0C, height at 0x10, bits for a pixel at 0x14 (always 8), 4 bytes each. The palette of 256 × 4 bytes is at 0x18 and the pixels at 0x418. When no opacity is above 0x90, the reader doubles them all.

**Wii, `.hvt`.** ` IVH` at 0, four letters for the kind at 0x08, width at 0x0E (2 bytes), height at 0x12 (2), bits for a pixel at 0x14 (4), pixels at 0x18. The letters are `S3TW` (CMPR), `G8A8` (IA8), `GRY8` (I8), `4443` (RGB5A3), `ARGB` (RGBA8) and `P8WI` (C8, with a palette of 512 bytes behind the pixels).

**Final Exam, `.hvt`**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `HVI ` or ` IVH` |
| 0x0C | 4 | `HEAD` |
| 0x14 | 4 | kind: `BGRA`, `BGRX`, `XRGB`, `ARGB`, and DXT1, 3 and 5 written as `DXT1`, `1TXD` or `TXD1` and so on |
| 0x18 | 4 | width |
| 0x1C | 4 | height |
| 0x20 | 4 | bits for a pixel |
| 0x24 | 4 | `X360` for that console |
| 0x28 | 4 | number of mipmaps |
| 0x3C | 4 | size of the largest picture |
| 0x40 | | pixels |

On the Xbox 360 the pixels are at 0x84, in the mixed order of its graphics chip, with sides rounded up to 32 pixels or 32 blocks, and in DXT blocks the two bytes of every pair are swapped. `ARGB` has its bytes in this order, but on the PlayStation 3 the order is red, green, blue, opacity. There, `ARGB` pictures with mipmaps are mixed like those of the Xbox.

## Open questions and notes

- Obscure-Explorer took much of its code from the editor and from an older tool of its author, so the two are not independent. [zwoBlender](https://github.com/Al-Hydra/zwoBlender/blob/c93c3f7a031e97c1faa4d4e08442b61102394284/zwoLib/texDict.py) is a third reader, for the `.dic` and `.dip` files of Windows only. It agrees about them.
- For `.hvi` the two disagree. The editor has a palette of red, green, blue and opacity in the order the PlayStation 2 stores palettes, and mixed pixels. Obscure-Explorer has blue first and plain rows.

## Sources

- Makers: [Obscure](https://store.steampowered.com/app/254460) and [Final Exam](https://store.steampowered.com/app/233190) at Steam
- Date: <https://en.wikipedia.org/wiki/ObsCure>
- [`texDict.py` of zwoBlender](https://github.com/Al-Hydra/zwoBlender/blob/c93c3f7a031e97c1faa4d4e08442b61102394284/zwoLib/texDict.py)
- [`dic.rs`](https://github.com/Kapie77/Obscure-Explorer/blob/e9d88293a1a3e3ebe9fcf3a427c359745059d9c9/crates/textures/src/dic.rs)
- [`xbox.rs`](https://github.com/Kapie77/Obscure-Explorer/blob/e9d88293a1a3e3ebe9fcf3a427c359745059d9c9/crates/textures/src/xbox.rs)
- [`psp.rs`](https://github.com/Kapie77/Obscure-Explorer/blob/e9d88293a1a3e3ebe9fcf3a427c359745059d9c9/crates/textures/src/psp.rs)
- [`wii.rs`](https://github.com/Kapie77/Obscure-Explorer/blob/e9d88293a1a3e3ebe9fcf3a427c359745059d9c9/crates/textures/src/wii.rs)
- [`hvi.rs`](https://github.com/Kapie77/Obscure-Explorer/blob/e9d88293a1a3e3ebe9fcf3a427c359745059d9c9/crates/textures/src/hvi.rs)
- [`finalexam.rs`](https://github.com/Kapie77/Obscure-Explorer/blob/e9d88293a1a3e3ebe9fcf3a427c359745059d9c9/crates/textures/src/finalexam.rs)
- [`DicFile.cs`](https://github.com/HeitorSpectre/ObsCure-Texture-Editor/blob/3da9edf2bfb69176cc264b31d583059b1a84f453/DicFile.cs)
- [`HviFile.cs`](https://github.com/HeitorSpectre/ObsCure-Texture-Editor/blob/3da9edf2bfb69176cc264b31d583059b1a84f453/HviFile.cs)
- [`HvtFile.cs`](https://github.com/HeitorSpectre/ObsCure-Texture-Editor/blob/3da9edf2bfb69176cc264b31d583059b1a84f453/HvtFile.cs)
- [`FinalExamHvt.cs`](https://github.com/HeitorSpectre/ObsCure-Texture-Editor/blob/3da9edf2bfb69176cc264b31d583059b1a84f453/FinalExamHvt.cs)

---
id: crystal-dynamics-psx-textures
name: "Crystal Dynamics PlayStation texture file (.crm, .vrm)"
also_known_as: ["CRM", "VRM"]
kinds: ["raster", "texture"]
extensions: ["crm", "vrm"]
mime_types: []
platforms: ["PlayStation"]
developers: ["Crystal Dynamics"]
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
needs: ["date", "samples", "documentation"]
---

# Crystal Dynamics PlayStation texture file (.crm, .vrm)

Texture files of two PlayStation games by Crystal Dynamics from 1999: Gex 3: Deep Cover Gecko (`.vrm`) and Legacy of Kain: Soul Reaver (`.crm`). A file is a piece of the console's video memory as it is, with the pictures and their palettes side by side. The models of the game say which part is a picture and which palette belongs to it. The `.crm` files start like a [TIM picture](../t/tim-playstation-graphics.md). The later [`.vrm` files of Soul Reaver 2](../s/soul-reaver-2-vrm.md) are different.

## How to recognise it

A `.crm` file starts with the bytes `10 00 00 00 02 00 00 00 04 00 08 00`. For Gex 3 no sign is known.

## Versions and variants

| Game | Ending | Size of the piece |
|---|---|---|
| Gex 3 | `.vrm` | always 512 × 512 16-bit words |
| Soul Reaver | `.crm` | given in the header; 512 × 256 words in the game's files |

## What opens it

| Program | What it does |
|---|---|
| [ModelEx](https://github.com/TheSerioliOfNosgoth/ModelEx) | uses the textures for the games' models |
| [Only Skin Deep](https://github.com/TheSerioliOfNosgoth/OnlySkinDeep-Official) | an older program by the same people that opens `.crm` files |
| [Rewraithed](https://github.com/fmil95/rewraithed) | a rebuild of Soul Reaver that reads and writes `.crm` files; its README says that it is written with coding agents |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModelEx, `Gex3PSXVRMTextureFile.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/Textures/Gex3PSXVRMTextureFile.cs): the file of Gex 3
- [ModelEx, `SoulReaverPSXCRMTextureFile.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/Textures/SoulReaverPSXCRMTextureFile.cs): the file of Soul Reaver
- [ModelEx, `PSXTexturePage.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/Textures/PSXData/PSXTexturePage.cs): how pixels are taken from the words
- [Rewraithed, `lost_levels.c`](https://github.com/fmil95/rewraithed/blob/d0b58deb77b09e93be68e8119c44ee3ea87797a5/port/shared/lost_levels.c): the 36 bytes at the start of every `.crm` file (search for `crm_header`)

## Samples

None recorded yet.

## Original software

- [Gex 3: Deep Cover Gecko 1.0](https://archive.org/details/gex-3-version-1_202603), Crystal Dynamics, March 1999, American edition, for the PlayStation
- [Legacy of Kain: Soul Reaver, prototype of 14 April 1999](https://archive.org/details/legacy-of-kain-soul-reaver-apr-14-1999-prototype), for the PlayStation
- [Legacy of Kain: Soul Reaver, prototype of 16 February 1999](https://archive.org/details/LegacyOfKainSoulReaver19990216), for the PlayStation

None of them was opened for this page. Whether the prototypes have the same textures as the finished game was not checked.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Gex 3:** 20 bytes that ModelEx skips, then 512 rows of 512 words of 2 bytes.

**Soul Reaver:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 16 |
| 4 | 4 | 2 |
| 8 | 4 | 0x80004 |
| 12 | 4 | 0 |
| 16 | 2 + 2 | 512 and 512 |
| 20 | 4 | how far the piece is moved sideways in the video memory; 0 |
| 24 | 4 | 0 |
| 28 | 4 | width in words: 512 |
| 32 | 4 | height: 256 |
| 36 | | the words, 2 bytes each, row after row |

The first 20 bytes have the form of the header of a TIM picture with 16 bits per pixel and 512 × 512 pixels, but the file is shorter than that. A program for TIM pictures would take the next 16 bytes for pixels.

A word holds four pixels of 4 bits, two pixels of 8 bits or one pixel of 16 bits. The lowest bits are the left pixel. Pages of 256 × 256 pixels and the palettes are cut out by the numbers in the model.

## Open questions and notes

- The 20 bytes and the fixed size of 512 × 512 suggest that the `.vrm` files of Gex 3 are complete TIM pictures. No source that says so was found.
- Without the model a program can only show the whole memory, or the pages in shades of grey. ModelEx has such a mode.

## Sources

- <https://en.wikipedia.org/wiki/Gex_3:_Deep_Cover_Gecko>
- <https://en.wikipedia.org/wiki/Legacy_of_Kain:_Soul_Reaver>
- [ModelEx, `Gex3PSXVRMTextureFile.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/Textures/Gex3PSXVRMTextureFile.cs)
- [ModelEx, `SoulReaverPSXCRMTextureFile.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/Textures/SoulReaverPSXCRMTextureFile.cs)
- [ModelEx, `PSXTexturePage.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/Textures/PSXData/PSXTexturePage.cs)
- [Rewraithed, `lost_levels.c`](https://github.com/fmil95/rewraithed/blob/d0b58deb77b09e93be68e8119c44ee3ea87797a5/port/shared/lost_levels.c)

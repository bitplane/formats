---
id: nintendo-ds-ntft
name: "Nintendo DS bare graphics files (NTFT, NBFC, NBFS)"
also_known_as: ["NiTro File Tiles", "NiTro File Palette", "Nitro Basic File Character", "Nitro Basic File Palette", "Nitro Basic File Screen"]
kinds: ["texture", "game graphics, sprite or bitmap font"]
extensions: ["ntft", "ntfp", "nbfc", "nbfp", "nbfs", "plt", "char"]
mime_types: []
platforms: ["Nintendo DS"]
developers: []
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
needs: ["developer", "date", "samples"]
---

# Nintendo DS bare graphics files (NTFT, NBFC, NBFS)

Files that hold only the pixels, only the colours or only the tile map of a Nintendo DS picture. None of them has a head, so size and kind have to come from somewhere else.

## How to recognise it

There is no mark. Only the extension helps.

## Versions and variants

| Extension | Contents |
|---|---|
| `.ntft` | pixels of a texture in rows |
| `.ntfp`, `.nbfp`, `.plt` | colours |
| `.nbfc`, `.char` | tiles of 8×8 pixels |
| `.nbfs` | tile map |

Tinke treats files that end in `.NCL.L`, `.NCG.L` and `.NSC.L` in the same way: colours, tiles and map.

## What opens it

| Program | What it does |
|---|---|
| [Tinke](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/Images/Images/Main.cs) (Windows, C#) | shows all of them. The user has to set size and kind by hand if the first guess is wrong. The program is no longer maintained |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GBATEK: DS Files, 2D Video](https://problemkaputt.de/gbatek-ds-files-2d-video.htm) by Martin Korth: a short part on `.ntft` and `.ntfp`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nintendo DS NCGR / NCLR / NSCR](../n/nintendo-ds-ncgr-nclr-nscr.md): the same three parts with a head
- [Nintendo DS textures (NSBTX)](../n/nintendo-ds-nsbtx.md): explains the texture kinds 1 to 7 of the console

## Technical specification

Colours have 2 bytes, low byte first, with 5 bits each for red (lowest), green and blue.

A texture holds its pixels row by row, with 16 bits or with 8 or fewer bits each. Width and height are powers of two. A texture with 16 bits needs no palette.

Tiles have 8×8 pixels with 4 or 8 bits, 32 or 64 bytes for each tile. With 4 bits the left pixel is in the low half of the byte.

An entry of the tile map has 2 bytes: bits 0 to 9 tile number, bit 10 mirrored left to right, bit 11 mirrored top to bottom, bits 12 to 15 palette.

## Open questions and notes

- GBATEK says that a `.ntfp` can be as short as 6 or 8 bytes.
- If the number of pixels is a square number, Tinke first shows a square. Otherwise it puts 256 pixels in a row. This is a guess of the program and not in the file.
- Tinke reads at most 0x2000 bytes of a palette.
- Still to find: maker of the names

## Sources

- Date: no source
- [Tinke: `RawData.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Ekona/Images/RawData.cs)
- [Tinke: `README.md`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/README.md): the long names
- [GBATEK: DS Files, 2D Video](https://problemkaputt.de/gbatek-ds-files-2d-video.htm)

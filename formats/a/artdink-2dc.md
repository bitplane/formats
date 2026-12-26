---
id: artdink-2dc
name: "Artdink 2DC character picture"
also_known_as: ["CH2D"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["2dc"]
mime_types: []
platforms: ["PlayStation Portable", "PlayStation 3"]
developers: ["Artdink"]
first_released: "2010"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/Tantei_Opera_Milky_Holmes), the year of the first Milky Holmes game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# Artdink 2DC character picture

Pictures of people in talking scenes of Artdink's games. A file holds one or more pictures in a usual format and says where each stands on the screen.

## How to recognise it

The file begins with `ENDIBIGE`, or with `ENDILTLE`. After 16 bytes comes `CH2DHEAD`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Verviewer](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/Artdink%202DC.cs) (Windows, partly written with an AI tool) | shows the picture put together, for the Milky Holmes games |
| [2dcDump](https://github.com/kurdtkobain/AKB148Guam_psp_trans/blob/f54171bd409998b0f82a5ec8c7fd6ab8ef544d35/Tools/AKB148Tools/2dcDump/Program.cs) (Windows) | takes the TGA pictures out of files of AKB1/48 for the PSP |
| [2DCPS3Dump](https://github.com/kurdtkobain/AKB148Guam_psp_trans/blob/f54171bd409998b0f82a5ec8c7fd6ab8ef544d35/Tools/AKB148Tools/2DCPS3Dump/Program.cs) (Windows) | takes the pictures out of files of the PlayStation 3 version |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- AKB148Tools, [`CH2D.cs`](https://github.com/kurdtkobain/AKB148Guam_psp_trans/blob/f54171bd409998b0f82a5ec8c7fd6ab8ef544d35/Tools/AKB148Tools/2dcDump/CH2D.cs): list of the pieces and their sizes
- Verviewer, [`Artdink 2DC.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/Artdink%202DC.cs): how the parts are put together

## Samples

None recorded yet.

## Original software

Tantei Opera Milky Holmes and AKB1/48: Idol to Guam de Koishitara.

## Related formats

- [PlayStation GIM (PSP / PS3)](../p/playstation-gim.md) and [TGA](../t/tga.md): the pictures inside
- [Artdink AGI](../a/artdink-agi.md): another picture format from the maker's games

## Technical specification

Both readers take all numbers with the high byte first. The file is a row of pieces. Each begins with a name of 8 letters.

| Piece | Size in AKB1/48 | Contents |
|---|---|---|
| `ENDIBIGE` | 16 | start of the file |
| `CH2DHEAD` | 32 | not known |
| `CH2DHDET` | 32 | at 16 the number of pictures (4 bytes) |
| `CH2DCHAR` | 48 | not known |
| `CH2DPOSE` | 64 | at 16 the name of the pose, 8 letters |
| `CH2DPLAN` | 80 | place and size of the whole picture |
| `CH2DTEXI` | 48 and the picture | one picture, as often as `CH2DHDET` says |
| `CH2DEXPR` | | not known. Verviewer stops here |

Bytes that aren't used have the value 0xCC. The number at offset 12 of a piece is taken by Verviewer as the size of its head.

**`CH2DPLAN`**

| Offset | Size | Meaning |
|---|---|---|
| 0x30 | 4 | x, can be below 0 |
| 0x34 | 4 | y, can be below 0 |
| 0x38 | 4 | width |
| 0x3C | 4 | height |

**`CH2DTEXI`**

| Offset | Size | Meaning |
|---|---|---|
| 0x08 | 4 | size of the piece. The next one begins at a multiple of 16 |
| 0x0C | 4 | where the picture begins, counted from the start of the piece |
| 0x10 | 4 | size of the picture |
| 0x20 | 4 | x, can be below 0 |
| 0x24 | 4 | y, can be below 0 |

The picture is a whole GIM or TGA file. The parts are drawn at their x and y on an empty picture with the size from `CH2DPLAN`.

## Open questions and notes

- In AKB1/48 most files have TGA pictures, but a list in 2dcDump names about 90 files with GIM.
- Verviewer draws only the first two pictures of a file.
- In the PlayStation 3 files the pictures are saved with the ending `.jpga`. The tool doesn't say what is in them. It also reads the size with the low byte first, unlike the two others.
- What Verviewer does with the x and y of `CH2DPLAN`: it reads them but doesn't use them.
- Still to find: meaning of the numbers in most pieces
- Still to find: whether files that begin with ENDILTLE have the low byte first

## Sources

- [Verviewer, `readme.md`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/readme.md): the games, and how the program was written
- [AKB148Guam_psp_trans, `README.md`](https://github.com/kurdtkobain/AKB148Guam_psp_trans/blob/f54171bd409998b0f82a5ec8c7fd6ab8ef544d35/README.md): the game
- [`CH2D.cs`](https://github.com/kurdtkobain/AKB148Guam_psp_trans/blob/f54171bd409998b0f82a5ec8c7fd6ab8ef544d35/Tools/AKB148Tools/2dcDump/CH2D.cs)
- [`Artdink 2DC.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/Artdink%202DC.cs)

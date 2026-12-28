---
id: nintendo-bflyt
name: "Nintendo screen layout (BRLYT, BCLYT, BFLYT)"
also_known_as: ["RLYT", "CLYT", "FLYT"]
kinds: ["document, catalogue or container", "vector"]
extensions: ["bflyt", "bclyt", "brlyt"]
mime_types: []
platforms: ["Wii", "Nintendo 3DS", "Wii U", "Nintendo Switch"]
developers: ["Nintendo"]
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
needs: ["date", "samples", "original software"]
---

# Nintendo screen layout (BRLYT, BCLYT, BFLYT)

The layout of a screen in the menus of Nintendo's consoles. It is a tree of rectangles, called panes, that hold pictures, text or frames. The pictures and fonts are in other files and are named here.

## How to recognise it

Begins with `RLYT` (Wii), `CLYT` (3DS) or `FLYT` (later ones). A section `lyt1` follows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Switch Toolbox](https://github.com/KillzXGaming/Switch-Toolbox) (Windows) | shows and edits the layout |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [BFLYT in kinnay's Nintendo file formats](https://github.com/kinnay/Nintendo-File-Formats/blob/67b9f0515c5bae2cedd8e38637a09852285ef940/src/libs/nw/bflyt.md): version 2.2.0.0
- Switch Toolbox, [`Header.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/CAFE/Header.cs), [`PAN1.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/CAFE/Panes/PAN1.cs), [`PIC1.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/CAFE/Panes/PIC1.cs), [`TXT1.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/CAFE/Panes/TXT1.cs), [`GRP1.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/CAFE/GRP1.cs), [`MAT1.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/CAFE/MAT1.cs) and, for the Wii, [`BRLYT.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/Rev/BRLYT.cs)
- [Kaitai description](https://github.com/quatric/Wii-Kaitai/blob/9d31c7f8fc7ddc7d778cd903cead1658cb349041/nw4c/bflyt.ksy)

- 3dbrew: [CLYT format](https://www.3dbrew.org/wiki/CLYT_format)

## Samples

None recorded yet.

## Original software

- [Mario Kart Wii](https://archive.org/details/mario-kart-wii-usa-en-fr-es_202406) (Nintendo, 2008, Wii), American
- [Splatoon](https://archive.org/details/splatoon_202511) (Nintendo, Wii U). Changed copy: unpacked; an unchanged full game was not found
- [Mario Kart 8 Deluxe, demo for shops](https://archive.org/details/mk8d-kiosk-demo) (Nintendo, Nintendo Switch)

The sources name no game, so it isn't known whether these have such files. None of them was opened for this page.

## Related formats

- [Nintendo layout animation (BRLAN, BCLAN, BFLAN)](../n/nintendo-bflan.md): moves the parts of a layout
- [Nintendo console font (BRFNT, BCFNT, BFFNT)](../n/nintendo-bffnt.md): the fonts
- [Nintendo BCLIM / BFLIM](../n/nintendo-bclim-bflim.md): the pictures

## Technical specification

This is the `FLYT` kind. The byte order is that of the console. The header has 20 bytes: signature, 0xFEFF (2 bytes), size of the header (2), version (4), size of the file (4), number of sections (2), 2 unused bytes. In `RLYT` it has 16: signature, 0xFEFF, version (2), size of the file (4), size of the header (2), number of sections (2).

Every section begins with its name and its size, 4 bytes, these 8 bytes included.

| Section | Meaning |
|---|---|
| `lyt1` | size of the screen |
| `txl1`, `fnl1` | names of the textures, names of the fonts |
| `mat1` | materials: names, colours, textures and how they are mixed |
| `pan1` | empty pane |
| `pic1` | picture |
| `txt1` | text |
| `wnd1` | window with a frame |
| `bnd1` | area that isn't drawn |
| `prt1` | another layout, used as a part |
| `pas1`, `pae1` | begin and end of the children of the pane before |
| `grp1`, `grs1`, `gre1` | group of panes, and begin and end of its children |
| `usd1`, `cnt1` | extra data |

The panes stand in the order of the tree, and there are no pointers. Text and numbers in the sections, with places from the start of the section:

**`lyt1`**: 0x08 whether the middle is the origin (1 byte), 0x0C width, 0x10 height, both in floating point like all measures here. Later 0x14 and 0x18, the largest size of a part, and at 0x1C the name.

**`txl1`, `fnl1`**: at 0x08 the number of names (2 bytes), at 0x0C the places of the names, counted from 0x0C. In `RLYT` 4 unused bytes follow each place.

**Pane** (84 bytes, also the first part of `pic1`, `txt1`, `wnd1`, `bnd1` and `prt1`):

| Offset | Size | Meaning |
|---|---|---|
| 0x08 | 1 | flags: 1 visible, 2 alpha also counts for the children |
| 0x09 | 1 | origin: 2 bits each for across, down, and the same for the parent. 0 is the middle, 1 left or top, 2 right or bottom |
| 0x0A | 1 | alpha |
| 0x0B | 1 | scaling as a part |
| 0x0C | 24 | name |
| 0x24 | 8 | user data |
| 0x2C | 12 | position: x, y, z |
| 0x38 | 12 | rotation: x, y, z |
| 0x44 | 8 | scale: x, y |
| 0x4C | 8 | width, height |

**`pic1`** goes on with four colours (red, green, blue, alpha) for the corners top left, top right, bottom left and bottom right, the number of the material (2 bytes), the number of sets of texture corners (1 byte) and a filler byte. Each set has x and y for the four corners, in the same order.

**`txt1`** goes on with two lengths, the numbers of material and font (2 bytes each), alignment, slant, the place of the text at 0x64, colours at the top and bottom, the size of the letters, and the space between letters and lines. The text is UTF-16. The names in `txl1` and the numbers in `mat1` lead to the pictures.

**`grp1`**: name (24 bytes, or 34 from version 5 on), number of panes (2 bytes; with the name of 24 bytes 2 unused bytes follow), then the names of the panes, 24 bytes each.

**In `CLYT`** (3DS) some parts are smaller, says 3dbrew:

- A pane has 76 bytes. The name has 16 bytes, not 24, so everything behind it comes 8 bytes earlier: user data at 0x1C, position at 0x24, rotation at 0x30, scale at 0x3C, width and height at 0x44.
- In `mat1` stand the number of materials (4 bytes, at 0x08) and the places of the materials, from the start of the section.
- A material has a name (20 bytes), a colour (4), six more colours for mixing (24) and a number with bits (4). From the lowest bit on the bits are: number of textures (2 bits), of texture movements (2), of ways to make texture places (2), of mixing steps (3), and whether there is an alpha test, a blend mode, and only a texture (1 bit each).
- For each texture follow 4 bytes: its number (2), and for across and down a byte each with the repeat (0 stop at the edge, 1 repeat, 2 mirror) in the lowest two bits and the filter (0 nearest, 1 smooth) in the next two. Each movement has shift x, y, rotation, and scale x, y (20 bytes).

## Open questions and notes

- The Kaitai description says that the first length in `txt1` is the largest one and the second the one in use. In Switch Toolbox it is the other way round.
- The Kaitai description reads the origin with a division by 3. The other two use pairs of bits, which this page follows.
- The document and Switch Toolbox don't agree on how the frame data of `wnd1` begins: four numbers in floating point or eight of 2 bytes. Both make 16 bytes.
- How the materials of `RLYT` differ isn't described here. The description of `CLYT` stops before the steps that mix the textures.
- 3dbrew has other numbers for the origin of a pane in `CLYT`: 1 middle, 2 right, 3 left.

## Sources

- Date: no source
- [BFLYT in kinnay's Nintendo file formats](https://github.com/kinnay/Nintendo-File-Formats/blob/67b9f0515c5bae2cedd8e38637a09852285ef940/src/libs/nw/bflyt.md)
- [`Header.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/CAFE/Header.cs)
- [`PAN1.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/CAFE/Panes/PAN1.cs)
- [`PIC1.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/CAFE/Panes/PIC1.cs)
- [`TXT1.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/CAFE/Panes/TXT1.cs)
- [`GRP1.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/CAFE/GRP1.cs)
- [`MAT1.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/CAFE/MAT1.cs)
- [`BRLYT.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/Rev/BRLYT.cs)
- [Kaitai description](https://github.com/quatric/Wii-Kaitai/blob/9d31c7f8fc7ddc7d778cd903cead1658cb349041/nw4c/bflyt.ksy)

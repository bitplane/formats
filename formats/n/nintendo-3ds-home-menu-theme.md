---
id: nintendo-3ds-home-menu-theme
name: "Nintendo 3DS HOME Menu theme"
also_known_as: ["body_LZ.bin"]
kinds: ["texture", "document, catalogue or container"]
extensions: ["bin"]
mime_types: []
platforms: ["Nintendo 3DS"]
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
needs: ["date", "samples", "specification"]
---

# Nintendo 3DS HOME Menu theme

A theme for the HOME Menu of the Nintendo 3DS. One compressed file holds the backgrounds of both screens, pictures for folders and icons, colours and sounds. The music is a separate file.

## How to recognise it

- The two files are named `body_LZ.bin` and `bgm.bcstm`.
- `body_LZ.bin` begins with the byte 0x11, the mark of its compression.
- Unpacked, it begins with the number 1 in 4 bytes, low byte first, and is at least 0xC4 bytes long.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [3DS Theme Editor](https://github.com/usagirei/3DS-Theme-Editor) (C#) | reads and writes themes, imports and exports their pictures |

Two more editors, YATA and Yata-online, are known by name only and were not opened.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The [3dbrew wiki](https://www.3dbrew.org/wiki/Home_Menu/Themes) describes the files, all fields of the head and the sound part.
- [Theme.cs](https://github.com/usagirei/3DS-Theme-Editor/blob/da1ac2d19961a0f891a8e32c78f81604efc9733c/ThemeEditor.Common/Themes/Theme.cs) and [RawTexture.cs](https://github.com/usagirei/3DS-Theme-Editor/blob/da1ac2d19961a0f891a8e32c78f81604efc9733c/ThemeEditor.Common/Graphics/RawTexture.cs) of 3DS Theme Editor read the same data.

## Samples

None recorded yet.

## Original software

The HOME Menu of the console. Themes were sold as extra content for it.

## Related formats

- [Nintendo Switch theme (nxtheme)](../n/nintendo-switch-nxtheme.md) is for the console that followed.
- [PlayStation 3 theme (P3T)](../p/playstation-3-theme.md) and [PlayStation Portable theme (PTF)](../p/psp-theme-ptf.md) are themes of other consoles.

## Technical specification

Numbers are low byte first.

**Compression (LZ11)**

- Byte 0 is 0x11. The next 3 bytes are the unpacked size. If it is 0, the size follows in 4 more bytes.
- Then come groups: one byte of flags, highest bit first, for eight items. 0 is one byte to copy. 1 is a copy of earlier output.
- A copy begins with a byte whose upper 4 bits choose the form:

| Upper 4 bits | Bytes in all | Length | Distance |
|---|---|---|---|
| 0 | 3 | next 8 bits + 17 | last 12 bits + 1 |
| 1 | 4 | next 16 bits + 273 | last 12 bits + 1 |
| 2 to 15 | 2 | these 4 bits + 1 | last 12 bits + 1 |

A distance of 1 means the byte just written. In this part the high bits come first.

**Head of the unpacked file**

| Offset | Size | Field |
|---|---|---|
| 0x00 | 4 | version, 1 |
| 0x04 | 1 | preferred row of icons, according to the editor. Unknown in the wiki |
| 0x05 | 1 | not 0: play `bgm.bcstm` |
| 0x0C | 4 | top screen: 0 nothing, 1 colour, 2 colour with a pattern, 3 picture |
| 0x10 | 4 | top picture: 0 scrolling, 1 still, 3 scrolling slowly |
| 0x14 | 4 | offset of the colour of the top screen |
| 0x18 | 4 | offset of the top picture, or of the moving pattern |
| 0x1C | 4 | offset of a second pattern, which stands still. 0 for none |
| 0x20 | 4 | bottom screen: 0 nothing, 1 colour, 3 picture |
| 0x24 | 4 | bottom picture: 0 scrolling, 1 still, 2 three pages in turn, 3 scrolling slowly, 4 three pages forth and back |
| 0x28 | 4 | offset of the bottom picture |
| 0x3C | 4 | 1: folder pictures are there |
| 0x40, 0x44 | 4 each | offsets of the closed and the open folder |
| 0x50 | 4 | 1: icon frames are there |
| 0x54, 0x58 | 4 each | offsets of the large and the small icon frame |
| 0xB8 | 4 | 1: sounds are there |
| 0xBC, 0xC0 | 4 each | size (at most 0x2DC00) and offset of the sounds |

Most of the other fields from 0x2C to 0xB4 are pairs of a switch and an offset. Each leads to a small block of colours, 3 bytes each in the order red, green, blue: the pointer, folders, icons, arrows, buttons and texts. The wiki names them one by one.

**Pictures**

| Picture | Stored size | Shown part | Pixels |
|---|---|---|---|
| top, still | 512 × 256 | 412 × 240 | 16 bits |
| top, scrolling | 1024 × 256 | 1008 × 240 | 16 bits |
| bottom, still | 512 × 256 | 320 × 240 | 16 bits |
| bottom, scrolling | 1024 × 256 | 1008 × 240 | 16 bits |
| bottom, pages | 1024 × 256 | 960 × 240, three of 320 × 240 | 16 bits |
| pattern of the top screen | 64 × 64 | all | 8 bits of opacity |
| closed folder | 128 × 64 | 74 × 64 | 24 bits |
| open folder | 128 × 64 | 82 × 64 | 24 bits |
| large icon frame | 64 × 128 | 36 × 72 | 24 bits |
| small icon frame | 32 × 64 | 25 × 50 | 24 bits |

- **Order**: squares of 8 × 8 pixels, from left to right and from the top down. Inside a square the pixels go in Z order: (0,0), (1,0), (0,1), (1,1), then the next group of four to the right, and so on. The even bits of the count are x, the odd bits y.
- **16 bits**: red in the top 5 bits, then 6 of green and 5 of blue. Low byte first.
- **24 bits**: the bytes are blue, green, red.
- **Pattern**: turned by 90 degrees. The editor turns it clockwise to show it.

## Open questions and notes

- The editor calls the 16-bit kind "Bgr565" and the wiki "RGB565". The code puts red in the top bits, so both mean the same data.
- The editor treats the numbers of the top colour as a scale from 0 to 100, while the wiki speaks of 0 to 255 for the gradient. Neither was tried.
- The control file of the shop content also holds icons, `icons/<number>.icn`: 48 × 48 pixels in the same 16-bit order, without a head. This is from the wiki alone.
- Still to find: meaning of several colours

## Sources

- Date: no source
- [3dbrew: Home Menu/Themes](https://www.3dbrew.org/wiki/Home_Menu/Themes)
- [3DS Theme Editor: Theme.cs](https://github.com/usagirei/3DS-Theme-Editor/blob/da1ac2d19961a0f891a8e32c78f81604efc9733c/ThemeEditor.Common/Themes/Theme.cs)
- [3DS Theme Editor: RawTexture.cs](https://github.com/usagirei/3DS-Theme-Editor/blob/da1ac2d19961a0f891a8e32c78f81604efc9733c/ThemeEditor.Common/Graphics/RawTexture.cs)
- [3DS Theme Editor: GraphicUtils.cs](https://github.com/usagirei/3DS-Theme-Editor/blob/da1ac2d19961a0f891a8e32c78f81604efc9733c/ThemeEditor.Common/Graphics/GraphicUtils.cs)
- [3DS Theme Editor: TopSolidSet.cs](https://github.com/usagirei/3DS-Theme-Editor/blob/da1ac2d19961a0f891a8e32c78f81604efc9733c/ThemeEditor.Common/Themes/ColorSets/TopSolidSet.cs)
- [3DS Theme Editor: LZ11.cs](https://github.com/usagirei/3DS-Theme-Editor/blob/da1ac2d19961a0f891a8e32c78f81604efc9733c/ThemeEditor.Common/Compression/LZ11.cs)

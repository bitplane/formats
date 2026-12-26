---
id: gamemaker-data-win
name: "GameMaker data file (data.win)"
also_known_as: ["data.win", "game.unx", "GMQOI", "TXTR"]
kinds: ["texture", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["win"]
mime_types: []
platforms: ["Windows"]
developers: ["YoYo Games"]
first_released: "<=2010"
date_basis: "sourced limit: a description of the layout is dated 19 December 2010"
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

# GameMaker data file (data.win)

The one file into which GameMaker packs a finished game: scripts, sounds, rooms and all pictures. The pictures lie together on large sheets. Smaller tables say which part of a sheet is a frame of a sprite, a background or a letter. A sheet is a PNG file or, in newer versions, GameMaker's own kind of [Quite OK Image Format](../q/quite-ok-image-format.md).

## How to recognise it

`FORM` at the start and `GEN8` at offset 8. Later in the file there is a chunk `TXTR`.

A sheet by itself starts with the usual mark of a PNG, with `fioq`, with `2zoq` or with `DDS `.

## Versions and variants

The version of GameMaker is in the chunk `GEN8`. It decides the size of a sheet's entry:

| From version | Added to the entry of a sheet |
|---|---|
| start | one number, then the offset of the picture |
| 2.0.6 | number of smaller copies |
| 2022.3 | size of the picture in bytes |
| 2022.9 | width, height and number within its group. The picture can also be a file of its own, and then the offset is 0 |

## What opens it

| Program | What it does |
|---|---|
| [UndertaleModTool](https://github.com/UnderminersTeam/UndertaleModTool) | shows and changes everything in the file |
| [YYTextureView](https://github.com/YAL-GameMaker-Tools/YYTextureView) | shows the sheets in the web browser |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Early description of the whole file](https://gist.github.com/kvanbere/8946315/c6e3dbf46dfdc038ea50e971b22abbc0c6a707ef), with a text of 2010
- [GMQOI](https://github.com/ButterscotchRunner/DataWin/blob/2b1b83cc9d31e8fe2a0f0f2ded93f9e81c7ddf16/GMQOI.md), a description of GameMaker's own picture format
- UndertaleModTool: [sheets](https://github.com/UnderminersTeam/UndertaleModTool/blob/d73b2cbe89675cc197033f5572c5eb635e67089a/UndertaleModLib/Models/UndertaleEmbeddedTexture.cs), [parts of a sheet](https://github.com/UnderminersTeam/UndertaleModTool/blob/d73b2cbe89675cc197033f5572c5eb635e67089a/UndertaleModLib/Models/UndertaleTexturePageItem.cs), [sprites](https://github.com/UnderminersTeam/UndertaleModTool/blob/d73b2cbe89675cc197033f5572c5eb635e67089a/UndertaleModLib/Models/UndertaleSprite.cs), [fonts](https://github.com/UnderminersTeam/UndertaleModTool/blob/d73b2cbe89675cc197033f5572c5eb635e67089a/UndertaleModLib/Models/UndertaleFont.cs), [pictures](https://github.com/UnderminersTeam/UndertaleModTool/blob/d73b2cbe89675cc197033f5572c5eb635e67089a/UndertaleModLib/Util/GMImage.cs) and [GMQOI](https://github.com/UnderminersTeam/UndertaleModTool/blob/d73b2cbe89675cc197033f5572c5eb635e67089a/UndertaleModLib/Util/QoiConverter.cs)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Quite OK Image Format](../q/quite-ok-image-format.md)
- [PNG](../p/png.md)
- [DirectDraw Surface](../d/directdraw-surface.md)

## Technical specification

Numbers have the low byte first and 4 bytes, unless said otherwise. Offsets count from the start of the file.

**Chunks.** A chunk is four letters, the size of its content and the content. `FORM` is the outermost one, and all others lie inside it. The chunks for pictures start with a count and then an offset for each entry.

| Chunk | Entries |
|---|---|
| `TXTR` | sheets |
| `TPAG` | parts of a sheet |
| `SPRT` | sprites |
| `BGND` | backgrounds |
| `FONT` | fonts |

**`TXTR`.** The table above lists what stands in an entry. The pictures follow after the entries, each at a multiple of 128 bytes. In the old files there is no size, so a reader has to follow the chunks of the PNG file to its end.

**`TPAG`, 22 bytes.** Eleven numbers of 2 bytes:

| Offset | Meaning |
|---|---|
| 0, 2 | left and top on the sheet |
| 4, 6 | width and height on the sheet |
| 8, 10 | left and top in the finished picture |
| 12, 14 | width and height there |
| 16, 18 | width and height of the finished picture |
| 20 | number of the sheet, from 0 |

What the part doesn't cover is transparent. This way the empty edges of a frame take no space on the sheet.

**`SPRT`**

| Offset | Meaning |
|---|---|
| 0 | offset of the name |
| 4, 8 | width and height |
| 12, 16, 20, 24 | edges for collisions: left, right, bottom, top |
| 28, 32, 36 | transparent, smooth, load early: 0 or 1 |
| 40 | how the edges were found |
| 44 | kind of the collision masks |
| 48, 52 | point of the sprite that is placed at its position, x and y |
| 56 | number of frames, or -1 |

After the count come the offsets of the frames in `TPAG`. Then come the number of masks and the masks with 1 bit for each pixel, each row filled up to whole bytes, and all masks together to 4 bytes. If the count is -1, a version and a kind follow: 0 is a normal sprite, and others hold Flash or Spine animations. In GameMaker 2 the speed is there too, and from version 2 of the sprite on the offsets of more parts.

**`FONT`.** The names of the font, its size, bold and italic, the range of its codes, the offset of its part in `TPAG`, two scales of 4 bytes (float), and the letters. Newer versions add lines for heights. A negative size is a float with its sign turned. Each letter has numbers of 2 bytes: code, left, top, width and height in the part, step to the next letter, shift of the picture, and a list of kerning pairs. The list is a count, and for each pair the code of the letter before and the change of the step. From version 2024.11 on there is one more number before the list, always 0.

**GMQOI (`fioq`)**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `fioq` |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | size of the data after this header |

The pixels run in rows from the top left. The pixel "before the first" is black and solid. There is a table of 64 colours, all zero at the start. After every step the colour goes into the table at the place (red XOR green XOR blue XOR opacity) AND 63.

| First byte | Bytes | Meaning |
|---|---|---|
| `00iiiiii` | 1 | colour from place i of the table |
| `010nnnnn` | 1 | the last colour n + 1 times |
| `011nnnnn nnnnnnnn` | 2 | the last colour n + 33 times |
| `10rrggbb` | 1 | small changes, each -2 to 1 |
| `110rrrrr ggggbbbb` | 2 | red -16 to 15, green and blue -8 to 7 |
| `1110rrrr rgggggbb bbbaaaaa` | 3 | all four, -16 to 15 |
| `1111rgba` | 1 to 5 | for each bit that is set, a new value follows |

The changes are numbers with a sign in two's complement and are added to the last colour.

This is not the finished QOI format but close to its [first public version](https://github.com/phoboslab/qoi/blob/19dc63cf17456433f2d0086e5fa0f6372018bdc7/qoi.h) of November 2021, which has the same steps and the same small header, and the same place in the table. In that version the letters are `qoif`, and the changes are stored with 1, 7 or 15 added, so the ranges differ by one.

**`2zoq`.** The same with bzip2 on top: the four letters, width and height (2 bytes each), from version 2022.5 on one number of 4 bytes, and then a bzip2 stream. It unpacks to a complete `fioq` picture with its header.

## Open questions and notes

- The extra number in `2zoq` is the size after unpacking for UndertaleModTool, and the size of the bzip2 stream in the description of GMQOI.
- The description of GMQOI supposes that on systems with the high byte first the letters read `qoif` and `qoz2`.
- The chunks for sounds, rooms and scripts are not described here.

## Sources

- Date: <https://gist.github.com/kvanbere/8946315/c6e3dbf46dfdc038ea50e971b22abbc0c6a707ef>
- <https://github.com/YAL-GameMaker-Tools/YYTextureView/blob/ba941615ca09542f47984fc6d42c22f9952729c8/src/YyTexture.hx>
- <https://github.com/phoboslab/qoi/blob/19dc63cf17456433f2d0086e5fa0f6372018bdc7/qoi.h>
- [Early description of the whole file](https://gist.github.com/kvanbere/8946315/c6e3dbf46dfdc038ea50e971b22abbc0c6a707ef)
- [GMQOI](https://github.com/ButterscotchRunner/DataWin/blob/2b1b83cc9d31e8fe2a0f0f2ded93f9e81c7ddf16/GMQOI.md)
- [sheets](https://github.com/UnderminersTeam/UndertaleModTool/blob/d73b2cbe89675cc197033f5572c5eb635e67089a/UndertaleModLib/Models/UndertaleEmbeddedTexture.cs)
- [parts of a sheet](https://github.com/UnderminersTeam/UndertaleModTool/blob/d73b2cbe89675cc197033f5572c5eb635e67089a/UndertaleModLib/Models/UndertaleTexturePageItem.cs)
- [sprites](https://github.com/UnderminersTeam/UndertaleModTool/blob/d73b2cbe89675cc197033f5572c5eb635e67089a/UndertaleModLib/Models/UndertaleSprite.cs)
- [fonts](https://github.com/UnderminersTeam/UndertaleModTool/blob/d73b2cbe89675cc197033f5572c5eb635e67089a/UndertaleModLib/Models/UndertaleFont.cs)
- [pictures](https://github.com/UnderminersTeam/UndertaleModTool/blob/d73b2cbe89675cc197033f5572c5eb635e67089a/UndertaleModLib/Util/GMImage.cs)
- [GMQOI](https://github.com/UnderminersTeam/UndertaleModTool/blob/d73b2cbe89675cc197033f5572c5eb635e67089a/UndertaleModLib/Util/QoiConverter.cs)

---
id: quake-2-texture
name: "Quake 2 Texture"
also_known_as: ["WAL"]
kinds: ["texture"]
extensions: ["wal"]
mime_types: []
platforms: []
developers: ["id Software"]
first_released: "1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: "Quake 2 Texture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["quakeTexture"]
opened_by: "library"
status: researched
needs: []
---

# Quake 2 Texture

Pictures for walls and floors in the game Quake II by id Software (1997), and in other games made with its engine. They have 256 colours.

## How to recognise it

There is no signature. The extension is `.wal`.

Names other tools give it: `Quake Texture :wal:`.

## Versions and variants

Only one is known.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads, but only if a program calls the reader directly, because the format cannot be recognised |
| XnView | in its format list |
| Noesis, IrfanView | used by dexvert to convert |
| [Wally](https://web.archive.org/web/20000817085545/http://www.telefragged.com/wally/) | an old editor for these files (archived copy) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`qfiles.h`](https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/qcommon/qfiles.h), id Software: the header, in the game's own source
- [Quake 2 BSP file format](https://www.flipcode.com/archives/Quake_2_BSP_File_Format.shtml), flipcode: has a section on WAL

## Samples

- [dexvert samples: quakeTexture](https://sembiance.com/fileFormatSamples/image/quakeTexture/)

## Original software

None recorded yet.

## Related formats

- [Quake 2D graphic](../q/quake-2d-graphic.md), [Quake sprite](../q/quake-sprite.md): pictures from the same maker's games
- [Daikatana WAL](../d/daikatana-wal.md): the form in Daikatana, with a palette in each file

## Technical specification

From the game's source. The header has 100 bytes, and numbers are little-endian:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 32 | name |
| 32 | 8 | width and height |
| 40 | 16 | places of four copies: full size, half, quarter and eighth |
| 56 | 32 | name of the next picture, for moving textures |
| 88 | 12 | how the game treats the surface |

The pixels are one byte each. The palette is not in the file, but is fixed by the game.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Quake_II>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Quake_2_Texture), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 380
- [dexvert: `src/format/image/quakeTexture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/quakeTexture.js)
- [pillow: `src/PIL/WalImageFile.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/WalImageFile.py)
- <https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/qcommon/qfiles.h>
- <https://www.flipcode.com/archives/Quake_2_BSP_File_Format.shtml>

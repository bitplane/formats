---
id: aimp-skin-project
name: "AIMP skin project (ACSJ)"
also_known_as: ["ACLIMG32", "AIMP Skin Editor project"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["acs5proj"]
mime_types: []
platforms: ["Windows"]
developers: ["AIMP DevTeam"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "documentation", "specification"]
---

# AIMP skin project (ACSJ)

The working file of the skin editor for the music player AIMP. It gathers pictures, forms, settings and scripts from which the editor makes a finished skin. Pictures lie in it in a form of their own, called ACLIMG32.

## How to recognise it

The file starts with `ACSJ`. A picture inside starts with `ACLIMG32`.

## Versions and variants

- `acs5proj` is the project of version 5, described here.
- `acs2` and later extensions are the finished skins that the player loads. No description of them was found.

## What opens it

| Program | What it does |
|---|---|
| AIMP Skin Editor (Windows, closed) | makes and opens them |
| [aimp-skin-builder](https://github.com/kongrolo/aimp-skin-builder/blob/3334726439e95b716e87833f391884b06b845e62/engine/acsj.py) (Python, made for use with AI helpers and probably mostly AI-written) | reads and writes projects |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- aimp-skin-builder, [reference](https://github.com/kongrolo/aimp-skin-builder/blob/3334726439e95b716e87833f391884b06b845e62/docs/reference.md)

## Samples

- No project was found. Finished skins, the kind made from projects, are in the [maker's catalogue](https://www.aimp.ru/?do=catalog&os=desktop&id=0)

## Original software

- [AIMP Skin Editor](https://www.aimp.ru/?do=download&os=desktop&cat=se) at the maker's site: 5.40.1435 of 14 November 2026, for Windows 7 and later

It was not opened for this page.

## Related formats

- [BMP](../b/bmp.md)

## Technical specification

All numbers have the low byte first. A text is a count of characters in two bytes, then UTF-16.

**Project**

| Place | Size | Meaning |
|---|---|---|
| 0 | 4 | `ACSJ` |
| 4 | 1 | version, 5 |
| 5 | 4 | the version of AIMP it is for, 500 |
| 9 | 4 | CRC-32 of everything from place 13, highest bit first: polynomial 04C11DB7 (hexadecimal), start value 0, no change at the end |
| 13 | – | name, author, description (texts) |
| – | 1 | 1 if a preview follows, a BMP file |
| – | 4 | number of entries |

An entry is its name (text), the length of its data (4 bytes), its kind (1 byte) and the data. Kinds: 1 picture (ACLIMG32), 2 set of pictures (XML), 3 form (XML), 6 settings (INI), 7 script (Pascal).

**Picture**

`ACLIMG32`, version 1 (4 bytes), number of blocks (4). A block has a four-letter name, a length (4) and its data.

| Block | Data |
|---|---|
| `bitz` | version 3, width, height, packed length (4 bytes each), then the pixels packed with zlib |
| `draw` | how the picture fills its place: 1 byte, 4 bytes |
| `layt` | 1 if there are margins (1 byte), number of frames (4), margins for stretching and margins for the contents (four numbers each), 17 bytes of zeros |
| `ifam` | 0 (1 byte), 0 (4), then two numbers for each frame |
| `XDPI` | resolution in dots per inch (2 bytes) |

- A pixel is blue, green, red, transparency. The colours are already multiplied by the transparency.
- Frames lie one below the other.
- Some pictures in the empty project of the editor have no `bitz` block.

## Open questions and notes

- Everything here rests on one tool that was worked out from files, without a word from the maker of AIMP.
- Still to find: a second source
- Still to find: finished skin acs2

## Sources

- Date: no source
- [aimp-skin-builder, acsj.py](https://github.com/kongrolo/aimp-skin-builder/blob/3334726439e95b716e87833f391884b06b845e62/engine/acsj.py)
- [aimp-skin-builder, crc32.py](https://github.com/kongrolo/aimp-skin-builder/blob/3334726439e95b716e87833f391884b06b845e62/engine/crc32.py)
- [aimp-skin-builder, aclimg.py](https://github.com/kongrolo/aimp-skin-builder/blob/3334726439e95b716e87833f391884b06b845e62/engine/aclimg.py)
- [reference](https://github.com/kongrolo/aimp-skin-builder/blob/3334726439e95b716e87833f391884b06b845e62/docs/reference.md)
- [AIMP: Skin Editor](https://www.aimp.ru/?do=download&os=desktop&cat=se)

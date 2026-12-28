---
id: nintendo-bfres
name: "BFRES textures (FTEX)"
also_known_as: ["FRES", "FTEX"]
kinds: ["texture", "3D model or scene", "document, catalogue or container"]
extensions: ["bfres"]
mime_types: []
platforms: ["Wii U", "Nintendo Switch"]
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
needs: ["date"]
---

# BFRES textures (FTEX)

The archive for 3D data in Nintendo's own games for the Wii U and the Switch. It holds models, textures and animations, each found by name. This page is about the textures of the Wii U files. On the Switch they are in a BNTX file, which is stored in the archive like any other file.

## How to recognise it

Begins with the text `FRES`. A texture inside begins with `FTEX`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Switch Toolbox](https://github.com/KillzXGaming/Switch-Toolbox) (Windows) | shows, exports and replaces models and textures |
| [BFRES-Tool](https://github.com/aboood40091/BFRES-Tool) (Python) | takes out and replaces the textures of Wii U files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [BFRES in kinnay's Nintendo file formats](https://github.com/kinnay/Nintendo-File-Formats/blob/67b9f0515c5bae2cedd8e38637a09852285ef940/src/libs/nw/bfres.md): version 3.0.0.1
- BFRES-Tool, [`bfres.py`](https://github.com/aboood40091/BFRES-Tool/blob/e00e9bcf6ca0e0dd5885a8cc9927f15c3e3892d9/bfres.py): a second reader that agrees

## Samples

- [Splatoon, unpacked](https://archive.org/details/splatoon_202511): packed `.szs` archives in the folder `base files/content/Model`. That they hold such files is taken from the folder's name

## Original software

- [Splatoon, showfloor demo](https://archive.org/details/splatoon_202402) (Nintendo, 2015, Wii U)
- [Splatoon](https://archive.org/details/splatoon_202511) (Nintendo, Wii U). Changed copy: unpacked; an unchanged full game was not found
- [Mario Kart 8 Deluxe, demo for shops](https://archive.org/details/mk8d-kiosk-demo) (Nintendo, Nintendo Switch)

None of them was opened for this page.

## Related formats

- [GTX (Wii U)](../w/wii-u-gtx.md): the description of the texture is the same
- [Nintendo Switch BNTX](../n/nintendo-switch-bntx.md): the textures of the Switch files

## Technical specification

This is version 3.0.0.1 of the Wii U. The high byte comes first. Every place counts from the position of the number itself, and can be negative.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `FRES` |
| 0x04 | 4 | version |
| 0x08 | 2 | 0xFEFF, which shows the byte order |
| 0x0A | 2 | size of the header, 16 |
| 0x0C | 4 | size of the file |
| 0x10 | 4 | alignment |
| 0x14 | 4 | place of the archive's name |
| 0x18 | 8 | size and place of the names |
| 0x20 | 48 | places of 12 lists. The first is for the models, the second (at 0x24) for the textures, the last for other files |
| 0x50 | 24 | number of objects for each of the 12 lists, 2 bytes each |

A list has its size, the number of objects, and entries of 16 bytes. The first entry is the root of a search tree and no object. An entry has the number of the bit to test (4 bytes), the entries to go to for 0 and 1 (2 bytes each), the place of the name and the place of the object.

**Texture** (`FTEX`):

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `FTEX` |
| 0x04 | 156 | the same description as in GTX |
| 0xA0 | 8 | not known |
| 0xA8 | 4 | place of the name |
| 0xAC | 4 | place of the path |
| 0xB0 | 4 | place of the pixels |
| 0xB4 | 4 | place of the mipmaps, or 0 |
| 0xB8 | 4 | place of the list of extra data |
| 0xBC | 2 | number of extra data |
| 0xBE | 2 | filler |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [BFRES in kinnay's Nintendo file formats](https://github.com/kinnay/Nintendo-File-Formats/blob/67b9f0515c5bae2cedd8e38637a09852285ef940/src/libs/nw/bfres.md)
- [`bfres.py`](https://github.com/aboood40091/BFRES-Tool/blob/e00e9bcf6ca0e0dd5885a8cc9927f15c3e3892d9/bfres.py)

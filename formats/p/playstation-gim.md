---
id: playstation-gim
name: "PlayStation GIM (PSP / PS3)"
also_known_as: ["Graphics Image Map"]
kinds: ["texture"]
extensions: ["gim"]
mime_types: []
platforms: ["PlayStation Portable", "PlayStation 3"]
developers: ["Sony"]
first_released: ">=2005"
date_basis: "sourced limit; the PlayStation Portable came out then"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["psxGIM"]
opened_by: "open tool"
status: researched
needs: []
---

# PlayStation GIM (PSP / PS3)

A texture file used in PlayStation Portable and PlayStation 3 games.

## How to recognise it

Begins `MIG` when the low byte comes first. When the high byte comes first it begins with a zero byte and `GIM1.00` (TrID).

## Versions and variants

| Kind | Byte order |
|---|---|
| `MIG` | low byte first |
| `GIM` | high byte first |

From [GARbro (shiikwi fork)](https://github.com/shiikwi/GARbro).

## What opens it

| Program | What it does |
|---|---|
| Puyo Tools | decodes the picture: C#, MIT licence; GIM is on its list of textures |
| GARbro | decodes the picture: in the shiikwi fork only; reads indexed, 16- and 32-bit pictures |
| gim2png (run by dexvert, wine) | another old program |
| noesis (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/PlayStation_Portable>

## Samples

- [dexvert samples: psxGIM](https://sembiance.com/fileFormatSamples/image/psxGIM/)

## Original software

None recorded yet.

## Related formats

- [Artdink 2DC](../a/artdink-2dc.md): holds GIM pictures and says where each stands on the screen

## Technical specification

A 16-byte header and then blocks, each with a type, its size, the distance to the next block and its header size. Type 4 is the picture and 5 the palette. The picture block gives the colour format, pixel order, width, height and bits per pixel. The pixel order can be plain rows or tiles made for the console.

## Open questions and notes

- The date is that of the PlayStation Portable.

## Sources

- Date: <https://en.wikipedia.org/wiki/PlayStation_Portable>
- <https://github.com/nickworonekin/puyotools>
- <https://github.com/shiikwi/GARbro> (`Psp_ArcGim.cs`)
- [dexvert: `src/format/image/psxGIM.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/psxGIM.js)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PlayStation Graphics Image Map)

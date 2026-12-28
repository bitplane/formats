---
id: twisted-metal-tms
name: "TMS textures (Twisted Metal)"
also_known_as: ["TXSP"]
kinds: ["texture"]
extensions: ["tms"]
mime_types: []
platforms: ["PlayStation", "Windows"]
developers: ["SingleTrac"]
first_released: "<=1995"
date_basis: "sourced limit: the dates of the .TMS files of the game for Windows"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# TMS textures (Twisted Metal)

Textures of the levels in the games Twisted Metal and Twisted Metal 2, for the PlayStation and Windows. A file is a list of [PlayStation TIM](../t/tim-playstation-graphics.md) pictures. The models that use them are in `.DMD` files, or in `.DPC` files on Windows.

## How to recognise it

The file starts with `TXSP` and the bytes `43 00 00 00`. The byte 43 is the letter C. TrID calls `.DPC` files, which start with `DCPMC`, a texture format. The tools below find models in them.

## Versions and variants

In Twisted Metal 2 a list of numbers stands before the pictures.

## What opens it

| Program | What it does |
|---|---|
| [Twisted](https://github.com/aybe/Twisted) | shows the models and textures of the first game |
| [tms.py](https://github.com/kirbycope/gta/blob/1c54c789721eae31c3b875be45033628c82707f4/tools/tm2/tms.py) | reads the files of the second game; written with an AI model |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`Tms.cs`](https://github.com/aybe/Twisted/blob/d91f0e4cb8fbf89734c8e6ee5007ee531f9c84a8/Assets/Scripts/Twisted/Formats/Graphics2D/Tms.cs) and [`Tim.cs`](https://github.com/aybe/Twisted/blob/d91f0e4cb8fbf89734c8e6ee5007ee531f9c84a8/Assets/Scripts/Twisted/Formats/Graphics2D/Tim.cs), Twisted
- [`tms.py`](https://github.com/kirbycope/gta/blob/1c54c789721eae31c3b875be45033628c82707f4/tools/tm2/tms.py): the second game. The project was mostly written by an AI model
- [TrID's list](https://mark0.net/soft-trid-deflist-t.html)

## Samples

- [Twisted Metal PC](https://archive.org/details/twisted-metal-pc): `.TMS` files in the folder `Metal/game/UADASH` of the second archive, such as `HARLEY_D.TMS` (46,496 bytes) and `CAB_DASH.TMS` (111,224)

## Original software

- [Twisted Metal PC](https://archive.org/details/twisted-metal-pc), SingleTrac, Windows, sold only in Japan: an image of the disc, and a second archive changed for newer Windows

## Related formats

- [TIM (PlayStation graphics)](../t/tim-playstation-graphics.md): the pictures inside

## Technical specification

From Twisted, and from tms.py for Twisted Metal 2. Numbers have 32 bits and are little-endian.

| Offset | Contents |
|---|---|
| 0 | `TXSP` |
| 4 | 43 (hex) |
| 8 | date and time in seconds since 1970 |
| 12 | number of pictures |
| 16 | only in Twisted Metal 2: a number for each picture |
| | for each picture: its length, then a TIM file of that length |

Each TIM file says at which place in the console's video memory it belongs. The models give places in that memory, not numbers of pictures.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Twisted Metal PC](https://archive.org/details/twisted-metal-pc): `UADASH/CAB_DASH.TMS` is dated 26 July 1995
- [`Tms.cs`](https://github.com/aybe/Twisted/blob/d91f0e4cb8fbf89734c8e6ee5007ee531f9c84a8/Assets/Scripts/Twisted/Formats/Graphics2D/Tms.cs)
- [`Tim.cs`](https://github.com/aybe/Twisted/blob/d91f0e4cb8fbf89734c8e6ee5007ee531f9c84a8/Assets/Scripts/Twisted/Formats/Graphics2D/Tim.cs)
- [`tms.py`](https://github.com/kirbycope/gta/blob/1c54c789721eae31c3b875be45033628c82707f4/tools/tm2/tms.py)
- [TrID's list](https://mark0.net/soft-trid-deflist-t.html)

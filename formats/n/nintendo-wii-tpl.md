---
id: nintendo-wii-tpl
name: "Nintendo Wii TPL"
also_known_as: ["Texture Palette Library"]
kinds: ["texture"]
extensions: ["tpl"]
mime_types: []
platforms: ["Nintendo Wii"]
developers: ["Nintendo"]
first_released: "<=2008"
date_basis: "sourced; between 2006 and 2008"
registry_ids:
  just_solve: "Nintendo Wii TPL"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Nintendo Wii TPL

A container for one or more pictures in games for the Nintendo Wii, and in the Wii's own menu.

## How to recognise it

Begins with `00 20 AF 30`. The extension is `.tpl`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| TPL | not found | The normal kind | [Custom Mario Kart wiki](https://wiki.tockdom.com/wiki/TPL_%28File_Format%29) |
| TPLx | not found | An extended kind; the list of pictures begins at byte 28 and not at byte 12 | [Custom Mario Kart wiki](https://wiki.tockdom.com/wiki/TPL_%28File_Format%29) |

## What opens it

| Program | What it does |
|---|---|
| [Wii.py](https://wiibrew.org/wiki/Wii.py) (Python) | listed by WiiBrew; its source was not read |

The Custom Mario Kart wiki has [a list of tools](https://wiki.tockdom.com/wiki/TPL_%28File_Format%29#Tools). No files have been opened to test any of them.

## Documentation

- [TPL (File Format)](https://wiki.tockdom.com/wiki/TPL_%28File_Format%29), Custom Mario Kart wiki
- [Tpl](https://wiibrew.org/wiki/Tpl), WiiBrew

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nintendo BTI](../n/nintendo-bti.md): one picture with the same pixels and another header
- [Tex0](https://fileformats.archiveteam.org/wiki/Tex0), [BRRES](https://fileformats.archiveteam.org/wiki/Nintendo_Wii_BRRES): other Wii files with the same pixels
- [Nintendo Wii BRRES and TEX0](../n/nintendo-wii-brres.md): textures inside resource files

## Technical specification

From the Custom Mario Kart wiki. All numbers are big-endian. The header has the signature, the number of pictures and the place of a list. For each picture the list gives the place of its header and of its palette, if it has one.

The header of a picture has the height and width, the format, the place of the pixels and the settings for making it larger or smaller. The pixels are stored in tiles of 32 or 64 bytes:

| Number | Format | Bits per pixel | Tile |
|---|---|---|---|
| 0 | I4, grey | 4 | 8×8 |
| 1 | I8, grey | 8 | 8×4 |
| 2 | IA4, grey and alpha | 8 | 8×4 |
| 3 | IA8, grey and alpha | 16 | 4×4 |
| 4 | RGB565 | 16 | 4×4 |
| 5 | RGB5A3, with alpha | 16 | 4×4 |
| 6 | RGBA32 | 32 | 4×4 |
| 8 | C4, palette | 4 | 8×8 |
| 9 | C8, palette | 8 | 8×4 |

There are more formats after these, which are on the wiki's page.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Nintendo_Wii_TPL>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Nintendo_Wii_TPL), CC0
- <https://wiibrew.org/wiki/Wii.py>
- <https://wiki.tockdom.com/wiki/TPL_%28File_Format%29>

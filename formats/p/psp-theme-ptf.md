---
id: psp-theme-ptf
name: "PlayStation Portable theme (PTF)"
also_known_as: ["PTF", "Sony PSP theme"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["ptf"]
mime_types: []
platforms: ["PlayStation Portable"]
developers: ["Sony"]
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
needs: ["date", "samples", "official document", "reverse engineering"]
---

# PlayStation Portable theme (PTF)

A theme for the menu of the PlayStation Portable: background, icons and a preview in one file.

## How to recognise it

The bytes `00 50 54 46 00 01 00 00` at the start: `PTF` with a 0 before and after it, then the version.

## Versions and variants

- The reader knows only this version, 1.0
- The pictures can be packed with zlib, with a packing called RLZ, or not at all

## What opens it

| Program | What it does |
|---|---|
| - [LibPSPThemes](https://github.com/GeofrontTeam/LibPSPThemes) | takes the pictures out and makes new themes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- LibPSPThemes, [ptf.py](https://github.com/GeofrontTeam/LibPSPThemes/blob/7ace443a51cbb5e90b42a4fc256e4ce0ceda9103/ptf.py): code of reader and writer

## Samples

None recorded yet.

## Original software

- Theme tools for the PlayStation Portable

## Related formats

- [PlayStation GIM (PSP / PS3)](../p/playstation-gim.md), the icons
- [PlayStation 3 theme (P3T)](../p/playstation-3-theme.md), the format of the next console, built in another way

## Technical specification

Numbers have the low byte first. Places are counted from the start of the file.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 8 | signature |
| 8 | 128 | name, UTF-8, filled with 0 |
| 136 | 48 | name of the file |
| 184 | 8 | version of the console software that is needed, as text, for example `6.20` |
| 192 | 8 | version of the theme, as text |
| 200 | 4 | not known. The writer puts 8 there |
| 204 | 52 | 0 |
| 256 | 4 each | places of the groups, up to 8. A 0 ends the list |

A group has a head of 32 bytes:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | number of the group, 0 to 7. The groups 0 to 4 must be there |
| 2 | 2 | number of items |
| 4 | 4 | size of the group without this head |
| 8 | 4 | place of the first item |
| 12 | 20 | 0 |

The items follow each other, each with a head of 32 bytes:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | number of the item |
| 2 | 2 | 0 |
| 4 | 2 | kind: 0 PNG, 1 JPEG, 2 TIFF, 3 GIF, 4 BMP, 5 GIM |
| 6 | 2 | packing: 0 none, 1 RLZ, 2 zlib |
| 8 | 4 | size of the data in the file, a multiple of 4 |
| 12 | 4 | size after unpacking |
| 16 | 16 | 0 |
| 32 | | the data, a complete picture file |

- The data is unpacked only if the size in the file is smaller than the size after unpacking.
- Item 2 of group 0 is no picture but a number of 4 bytes, 0 to 12, that chooses the kind of background.

## Open questions and notes

- What the groups stand for isn't told by the reader.
- RLZ isn't unpacked by the reader and isn't described here.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [ptf.py](https://github.com/GeofrontTeam/LibPSPThemes/blob/7ace443a51cbb5e90b42a4fc256e4ce0ceda9103/ptf.py)

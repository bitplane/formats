---
id: mzm
name: "MZM"
also_known_as: []
kinds: ["text or character art"]
extensions: ["mzm"]
mime_types: []
platforms: ["MS-DOS", "Windows", "Linux", "macOS"]
developers: ["Alexis Janson and the MegaZeux project"]
first_released: "~1994"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "MZM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date"]
---

# MZM

Pictures made of characters, for games built with MegaZeux, a program for making games that Alexis Janson started in 1994. A file is a piece of a game board or of one of its layers.

## How to recognise it

Begins with `MZM3`, `MZM2` or `MZMX`. The extension is `.mzm`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `MZMX` | not found; came with MZX 2.68 | The first kind. At most 255×255 characters, pieces of a board only; its header differs from the table below | [MegaZeux](https://github.com/AliceLR/megazeux/blob/4693f33154554fb8d925086ea60a6fd7ca180e9e/docs/fileform.html) |
| `MZM2` | not found; came with MegaZeux 2.80 | Larger sizes, robots and layers | [MegaZeux](https://github.com/AliceLR/megazeux/blob/4693f33154554fb8d925086ea60a6fd7ca180e9e/docs/fileform.html), https://fileformats.archiveteam.org/wiki/MZM |
| `MZM3` | not found; came with MegaZeux 2.84 | Adds the version of MegaZeux to the header | [MegaZeux](https://github.com/AliceLR/megazeux/blob/4693f33154554fb8d925086ea60a6fd7ca180e9e/docs/fileform.html) |

## What opens it

| Program | What it does |
|---|---|
| [MegaZeux](https://github.com/AliceLR/megazeux) | the original program; reads all kinds and writes the newest |
| Farbfeld Utilities | named by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MegaZeux file formats](https://github.com/AliceLR/megazeux/blob/4693f33154554fb8d925086ea60a6fd7ca180e9e/docs/fileform.html), by the project, under "Image File (.MZM)"
- [MZM](https://fileformats.archiveteam.org/wiki/MZM) on the ArchiveTeam wiki: a short description, in the public domain

## Samples

- [example.mzm](http://zzo38computer.org/backup/example.mzm): uses the letters and colours of the PC

## Original software

- [MegaZeux](https://github.com/AliceLR/megazeux): writes the format

## Related formats

- [BIN (Binary Text)](../b/bin-binary-text.md): the same data without a header

## Technical specification

Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | signature |
| 4 | 2 | width in characters |
| 6 | 2 | height in characters |
| 8 | 5 | about the game's robots |
| 13 | 1 | 0 = piece of a board, 1 = piece of a layer |
| 14 | 1 | 1 if saved from a running game |
| 15 | 2 | version (`MZM3` only) |
| 16 or 20 | | the characters |

A layer has two bytes for each place: the character and its colour, as in the PC's text mode. A board has 6 bytes for each place, since each is a thing in the game: its number, a setting, its colour, and the same three for what lies under it. Letters and colours can be changed by the game and are not in the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MZM), CC0
- [MegaZeux file formats](https://github.com/AliceLR/megazeux/blob/4693f33154554fb8d925086ea60a6fd7ca180e9e/docs/fileform.html)
- <https://github.com/AliceLR/megazeux>

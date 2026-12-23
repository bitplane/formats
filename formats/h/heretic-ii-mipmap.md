---
id: heretic-ii-mipmap
name: "Heretic II MipMap (M8 / M32)"
also_known_as: []
kinds: ["texture"]
extensions: ["m8", "m32"]
mime_types: []
platforms: ["Windows"]
developers: ["Raven Software"]
first_released: "1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hereticIIMipMap"]
opened_by: "open tool"
status: researched
needs: []
---

# Heretic II MipMap (M8 / M32)

Textures of the game Heretic II. Each file holds the same picture in several sizes, so that the game can use a small one for things that are far away.

## How to recognise it

Extension `.m8` or `.m32`. An `.m8` file begins with the number 2 (4 bytes, little-endian).

Names other tools give it: `Heretic II MipMap :m8:`.

## Versions and variants

| Extension | Pixels | Source |
|---|---|---|
| `.m8` | one of 256 colours | GtkRadiant |
| `.m32` | not checked | |

## What opens it

| Program | What it does |
|---|---|
| GtkRadiant (C++, open source) | decodes the largest picture in `.m8` |
| PNGCrushCS (C#) | reads and writes `.m8` and `.m32`; layout from real sample files |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GtkRadiant: m8.h](https://github.com/TTimo/GtkRadiant/blob/master/plugins/imagem8/m8.h): the header

## Samples

- [dexvert samples: hereticIIMipMap](https://sembiance.com/fileFormatSamples/image/hereticIIMipMap/)

## Original software

- Heretic II, a game for Windows, by Raven Software

## Related formats

None recorded yet.

## Technical specification

From GtkRadiant, for `.m8`: the version, a name of 32 bytes, then lists with the width, height and offset of each size. A second name for animations, the 256 colours and some settings follow. The pixels have one byte each.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Heretic_II>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/HereticM8`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/HereticM8)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 191
- [GtkRadiant: m8.cpp](https://github.com/TTimo/GtkRadiant/blob/master/plugins/imagem8/m8.cpp)

---
id: gran-turismo-tex1
name: "Gran Turismo texture (Tex1)"
also_known_as: ["TextureSet1", "Gran Turismo IMG"]
kinds: ["texture"]
extensions: ["img"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Polyphony Digital"]
first_released: "<=2001"
date_basis: "sourced limit: the year of the game Gran Turismo 3"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# Gran Turismo texture (Tex1)

Textures of the racing games Gran Turismo 3 and Gran Turismo 4 for the PlayStation 2.

## How to recognise it

The file begins with `Tex1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GTPS2ModelTool](https://github.com/Nenkai/GTPS2ModelTool) | takes an `.img` file on the command line, according to the wiki below |
| [GTAdhocToolchain](https://github.com/Nenkai/GTAdhocToolchain) | named by the wiki as a program that reads the format |
| [ImageHeat](https://github.com/bartlomiejduda/ImageHeat) | shows the pixels, if the user gives the size and the kind of pixels |

This comes from the wiki. None of the programs was opened. The author of the first two forbids the use of their code by AI, so their source wasn't read for this page.

## Documentation

- [Gran Turismo IMG](https://rewiki.miraheze.org/wiki/Gran_Turismo_IMG) at the ReWiki: the known part of the layout
- [PDTools](https://github.com/Nenkai/PDTools), tools for the files of the Gran Turismo games by the author of GTPS2ModelTool (not opened, see above)

## Samples

None recorded yet. The textures are on the discs of the games, see below.

## Original software

- [Gran Turismo 3](https://archive.org/details/granturismo-3), disc image at the Internet Archive
- [Gran Turismo 3, prototype of 18 April 2001](https://archive.org/details/gran-turismo-3-a-spec-apr-18-2001-prototype), disc image at the Internet Archive
- [Gran Turismo 4](https://archive.org/details/gran-turismo-4-ps-2-pal), European version, at the Internet Archive

None of them was opened for this page.

## Related formats

- [TIM2](../t/tim2.md): the usual texture format of the PlayStation 2

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `Tex1` |
| 4 | 92 | not known |
| 96 | 2 | width |
| 98 | 2 | height |
| 100 | 4 | offset of the palette |
| 104 | | not known |

Then come the pixels and after them the palette.

## Open questions and notes

- Where the pixels begin, and how many bits each one has, isn't in the wiki.
- The wiki takes `Tex1` as short for "TextureSet1s". So a file may be able to hold several textures.

## Sources

- Date: <https://en.wikipedia.org/wiki/Gran_Turismo_3:_A-Spec>
- [Gran Turismo IMG](https://rewiki.miraheze.org/wiki/Gran_Turismo_IMG) at the ReWiki

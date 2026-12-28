---
id: game-maker-gmspr-gmbck
name: "Game Maker sprite and background files (GMSPR, GMBCK)"
also_known_as: ["Game Maker Background Image", "Game Maker sprite"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["gmspr", "gmbck"]
mime_types: []
platforms: ["Windows"]
developers: ["YoYo Games"]
first_released: "<=2009"
date_basis: "sourced limit: the date of a copy of Game Maker 8.0, December 2009"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "second reader"]
---

# Game Maker sprite and background files (GMSPR, GMBCK)

Single sprites and backgrounds saved out of a project of Game Maker 8. A `.gmspr` file has a sprite and a `.gmbck` file a background with its settings, so they can be loaded into another project.

## How to recognise it

A `.gmspr` file starts with the number 1234321 in four bytes, low byte first: `91 D5 12 00`. A `.gmbck` file most likely starts in the same way.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Maker 8 (closed) | writes and loads the files |

## Documentation

- [instance: file formats of Game Maker](https://github.com/groverburger/instance/blob/cac87f1f4b166e07b729c181c96f1b4e0888df97/specs/file-formats.md): the form of `.gmspr`, checked by its author with one file
- [Game Maker 8 manual in Portuguese](https://archive.org/details/documentacao-game-maker-8-portugues): what a `.gmbck` file is for. Only the passage that the archive's text search shows was read.

## Samples

None recorded yet.

## Original software

- [Game Maker 8.0](https://archive.org/details/game-maker-8), YoYo Games, for Windows

## Related formats

None known.

## Technical specification

From the description in "instance". After the number 1234321 comes one block packed with zlib. It starts with the version, 800, and then has the sprite as in a project of Game Maker 8, from the x of its origin on. The name of the sprite and the time are left out. For `.gmbck` the author only expects the same form.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Game Maker 8.0](https://archive.org/details/game-maker-8), the date of the item
- [instance: file formats of Game Maker](https://github.com/groverburger/instance/blob/cac87f1f4b166e07b729c181c96f1b4e0888df97/specs/file-formats.md)
- [Game Maker 8 manual in Portuguese](https://archive.org/details/documentacao-game-maker-8-portugues)
- [Wikipedia: GameMaker](https://en.wikipedia.org/wiki/GameMaker): begun by Mark Overmars, developed by YoYo Games since 2007

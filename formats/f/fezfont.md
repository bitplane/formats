---
id: fezfont
name: "FEZ font (FEZFONT)"
also_known_as: [".fezfont.json", ".fezfont.png"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["json", "png"]
mime_types: []
platforms: ["Windows", "Linux", "Macintosh"]
developers: ["FEZModding"]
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
needs: ["date", "samples"]
---

# FEZ font (FEZFONT)

A font of the game FEZ, turned into two files that people can edit: a PNG picture with the letters and a JSON text with their places. The tool FEZRepacker makes the pair out of the game's own font and puts it back.

## How to recognise it

Two files with the same name and the endings `.fezfont.json` and `.fezfont.png`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FEZRepacker](https://github.com/FEZModding/FEZRepacker) (C#) | makes the pair from the game's file and the other way round |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FEZ Modding Wiki, [FEZFONT format](https://fezmodding.github.io/wiki/content/formats/fezfont)
- FEZRepacker, [`SpriteFontConverter.cs`](https://github.com/FEZModding/FEZRepacker/blob/ff1e0200a6a8306e34471165e2843b346fe2c415/Core/Conversion/Formats/SpriteFontConverter.cs) and [`SpriteFontPropertiesJsonModel.cs`](https://github.com/FEZModding/FEZRepacker/blob/ff1e0200a6a8306e34471165e2843b346fe2c415/Core/Definitions/Json/SpriteFontPropertiesJsonModel.cs)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DirectX Tool Kit SpriteFont](../d/directxtk-spritefont.md): fonts of a related kind, in one binary file
- [PNG](../p/png.md): the picture

## Technical specification

The JSON text has one object:

| Name | Meaning |
|---|---|
| `LineSpacing` | distance between lines |
| `Spacing` | extra distance between letters |
| `DefaultCharacter` | letter shown for one that is missing; may be left out |
| `Characters` | list of the letters |

Each letter has:

| Name | Meaning |
|---|---|
| `Character` | the letter |
| `GlyphBounds` | rectangle in the picture |
| `Cropping` | rectangle that moves the picture to its place in the line |
| `KerningData` | X: space on the left, Y: width, Z: space on the right |

Rectangles count from the top left corner. In the game's own file these are four lists side by side, and the picture is a texture. FEZRepacker stores the texture as DXT3 when it goes back into the game.

## Open questions and notes

- The game doesn't use `DefaultCharacter`. It always shows a space, so a font without a space could make it crash. This is from the wiki.

## Sources

- Date: no source
- [FEZ Modding Wiki](https://fezmodding.github.io/wiki/content/formats/fezfont)
- [FEZRepacker, `SpriteFontConverter.cs`](https://github.com/FEZModding/FEZRepacker/blob/ff1e0200a6a8306e34471165e2843b346fe2c415/Core/Conversion/Formats/SpriteFontConverter.cs)
- [FEZRepacker, `SpriteFontPropertiesJsonModel.cs`](https://github.com/FEZModding/FEZRepacker/blob/ff1e0200a6a8306e34471165e2843b346fe2c415/Core/Definitions/Json/SpriteFontPropertiesJsonModel.cs)

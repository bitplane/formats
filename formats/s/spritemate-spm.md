---
id: spritemate-spm
name: "Spritemate project"
also_known_as: ["SPM"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["spm"]
mime_types: []
platforms: ["Web browser"]
developers: ["Esshahn"]
first_released: "<=2017"
date_basis: "sourced limit: the date of the oldest description"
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

# Spritemate project

The project file of Spritemate, a sprite editor for the Commodore 64 that runs in the browser. It is a JSON text with the pixels of every sprite, the colours and the state of the animation.

## How to recognise it

A JSON object with the names `version`, `filename`, `colors`, `sprites` and `current_sprite`.

## Versions and variants

Files of early versions use short names for the four colours: `t`, `i`, `m1` and `m2` instead of `0` to `3`. Their sprites have no names. Spritemate changes both when it loads such a file.

## What opens it

| Program | What it does |
|---|---|
| Spritemate | reads and writes; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`SpriteTypes.ts`](https://github.com/Esshahn/spritemate/blob/e70a29d32a2040cc217193dfafc7f11418fc9cf4/src/js/SpriteTypes.ts): the parts of the file and their types.
- [`Save.ts`](https://github.com/Esshahn/spritemate/blob/e70a29d32a2040cc217193dfafc7f11418fc9cf4/src/js/Save.ts) and [`Load.ts`](https://github.com/Esshahn/spritemate/blob/e70a29d32a2040cc217193dfafc7f11418fc9cf4/src/js/Load.ts): writing and reading, with the changes for older files.
- [Readme](https://github.com/Esshahn/spritemate/blob/e70a29d32a2040cc217193dfafc7f11418fc9cf4/README.md): history of the program; the entry of 18 October 2017 already names the format.

## Samples

None recorded yet.

## Original software

[Spritemate](https://spritemate.com/), free, runs in the browser.

## Related formats

- [SpritePad](../s/spritepad.md), which Spritemate can also read and write

## Technical specification

| Name | Contents |
| --- | --- |
| `version` | version of the program |
| `filename` | name of the project |
| `colors` | three numbers from 0 to 15 of the C64's fixed colours: `0` background, `2` and `3` the two shared colours of multicolour sprites |
| `sprites` | list of sprites |
| `current_sprite` | number of the sprite that is being edited |
| `pen` | the pen in use, 0 to 3 |
| `animation` | settings of the animation |

**A sprite** has a `name`, its own `color` (0 to 15), the switches `multicolor`, `double_x`, `double_y` and `overlay`, and `pixels`: 21 rows, top row first, with 24 numbers each. 0 is clear, 1 the sprite's own colour, 2 and 3 the shared colours.

In a multicolour sprite a dot is two pixels wide. The list still has 24 numbers per row, and only every second one counts: Spritemate's export to other formats passes over the rest.

**An animation** has `startSprite`, `endSprite`, `fps`, `mode` (`restart` or `pingpong`), `doubleX` and `doubleY`.

## Open questions and notes

None recorded yet.

## Sources

- [`SpriteTypes.ts`](https://github.com/Esshahn/spritemate/blob/e70a29d32a2040cc217193dfafc7f11418fc9cf4/src/js/SpriteTypes.ts)
- [`Save.ts`](https://github.com/Esshahn/spritemate/blob/e70a29d32a2040cc217193dfafc7f11418fc9cf4/src/js/Save.ts)
- [`Load.ts`](https://github.com/Esshahn/spritemate/blob/e70a29d32a2040cc217193dfafc7f11418fc9cf4/src/js/Load.ts)
- [Readme](https://github.com/Esshahn/spritemate/blob/e70a29d32a2040cc217193dfafc7f11418fc9cf4/README.md)

---
id: swfty
name: "SWFTY"
also_known_as: []
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["swfty"]
mime_types: []
platforms: ["any"]
developers: []
first_released: "2018"
date_basis: "sourced limit: the first year in the notice of rights"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# SWFTY

Pictures and text taken from a Flash file, so that games can show them without Flash. All pictures are on one sheet.

## How to recognise it

A ZIP file with `tilemap.png` and `definitions.json` or `definitions.bin`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SWFTY](https://github.com/starburst997/SWFTY) (Haxe) | makes the files from SWF; shows them in the engines Heaps and OpenFL |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SWFTY: `Structure.hx`](https://github.com/starburst997/SWFTY/blob/5afcb5359235b95f098f062a041b132819cdc517/src/swfty/Structure.hx) (the settings) and [`BaseLayer.hx`](https://github.com/starburst997/SWFTY/blob/5afcb5359235b95f098f062a041b132819cdc517/src/swfty/renderer/BaseLayer.hx) (the reader)

## Samples

None recorded yet.

## Original software

[SWFTY](https://github.com/starburst997/SWFTY). Its page calls the program unfinished.

## Related formats

None known.

## Technical specification

From the program's source. `tilemap.png` has all pictures, letters too. The settings are either in `definitions.json` or, in the form of the library hxbit, in `definitions.bin`.

| Setting | Meaning |
|---|---|
| `tilemap` | width, height, scale and reserved space of the sheet |
| `name` | name of the file |
| `tiles` | pictures: number, x, y, width, height and the size before scaling |
| `fonts` | number, name, colour, size, bold, italic, picture, heights, and letters |
| `definitions` | objects: number, name and a list of parts |

A letter has its number, the number of its picture, an x and y offset, the step to the next letter and its height.

A part of an object has a number, a name, whether it can be seen, how solid it is, and its place as six numbers: `a`, `b`, `c`, `d`, `tx` and `ty`. It may also have a mask, a text, a way of mixing, a change of colour, and `shapes`, each with the number of a picture and a place of its own.

## Open questions and notes

None recorded yet.

## Sources

- [SWFTY: `Structure.hx`](https://github.com/starburst997/SWFTY/blob/5afcb5359235b95f098f062a041b132819cdc517/src/swfty/Structure.hx)
- [`BaseLayer.hx`](https://github.com/starburst997/SWFTY/blob/5afcb5359235b95f098f062a041b132819cdc517/src/swfty/renderer/BaseLayer.hx)

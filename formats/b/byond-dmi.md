---
id: byond-dmi
name: "BYOND icon (DMI)"
also_known_as: ["Dream Maker icon"]
kinds: ["game graphics, sprite or bitmap font", "animation", "icon or cursor"]
extensions: ["dmi"]
mime_types: []
platforms: ["Windows"]
developers: ["BYOND"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "documentation"]
---

# BYOND icon (DMI)

The pictures of games made with BYOND, a system for online games with its own language, Dream Maker. Each file is a normal PNG picture with many small frames side by side. A text in the PNG file says which frames belong together, which way the figure looks and how long each frame stays. Space Station 13 is a well-known game that uses them.

## How to recognise it

It is a PNG file. One of its compressed text chunks (`zTXt`) holds a text that starts with `# BEGIN DMI`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Dream Maker, part of BYOND (Windows; closed) | the editor that these files come from |
| [dmi](https://docs.rs/crate/dmi/0.5.1) | library for Rust; reads and writes them |
| [dmi_read](https://github.com/DeeUnderscore/dmi_read) | reads the text and the frames |
| any PNG program | shows all frames at once |

They were not opened for this page.

## Documentation

- [`icon.rs` of the dmi library](https://docs.rs/crate/dmi/0.5.1/source/src/icon.rs)
- [`README.md` of dmi_read](https://github.com/DeeUnderscore/dmi_read/blob/f6e6478002881a595b41e4228c0004e3b8339bc0/README.md)
- [BYOND data docs](https://github.com/20kdc/byond-data-docs/tree/bf6023dfa3860312a299f2d335e251d2dece5abd): notes about BYOND's files, not from the maker
- [Space Station 13](https://en.wikipedia.org/wiki/Space_Station_13), at Wikipedia: a game made with BYOND

## Samples

- [Icons of Space Station 13](https://github.com/tgstation/tgstation/tree/c431acb38805ff8a7380d1a5fb15d97a5abd5077/icons), from the tgstation version of the game

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md): the file around it
- [APNG](../a/apng.md): another way to put frames into a PNG file

## Technical specification

From the source of the dmi library. The text looks like this, with a tab in front of the lines that are set in:

```
# BEGIN DMI
version = 4.0
	width = 32
	height = 32
state = "walk"
	dirs = 4
	frames = 2
	delay = 1,1
# END DMI
```

- `width` and `height` give the size of one frame. Without them it is 32 by 32. The size of the whole picture must be a multiple of it.
- Each `state` is one icon with a name. `dirs` is 1, 4 or 8, `frames` is the number of steps.
- `delay` has a number for each step. `loop`, `rewind`, `movement` and `hotspot` can follow.

The frames stand in rows, from left to right and from top to bottom, one state after the other. For each step there is a picture for each direction, in this order: south, north, east, west, south-east, south-west, north-east, north-west.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [`icon.rs` of the dmi library](https://docs.rs/crate/dmi/0.5.1/source/src/icon.rs)
- [`README.md` of dmi_read](https://github.com/DeeUnderscore/dmi_read/blob/f6e6478002881a595b41e4228c0004e3b8339bc0/README.md)
- [BYOND data docs](https://github.com/20kdc/byond-data-docs/tree/bf6023dfa3860312a299f2d335e251d2dece5abd)
- [Space Station 13](https://en.wikipedia.org/wiki/Space_Station_13)

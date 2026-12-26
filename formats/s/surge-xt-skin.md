---
id: surge-xt-skin
name: "Surge XT skin"
also_known_as: ["surge-skin"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["surge-skin", "xml"]
mime_types: []
platforms: ["Windows", "Macintosh", "Linux"]
developers: ["Surge Synth Team"]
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
needs: ["date"]
---

# Surge XT skin

The look of Surge XT, an open synthesizer. A skin is a folder, not a single file: `skin.xml` places and colours the knobs, SVG files draw them.

## How to recognise it

A folder whose name ends in `.surge-skin` with a file `skin.xml`. Its root element is `surge-skin`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Surge XT](https://github.com/surge-synthesizer/surge/blob/d6ee07b9349ec8daa393afb79bfa502af3abc951/src/surge-xt/gui/SkinSupport.cpp) | loads the skins |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Surge Synth Team, [Developing Surge XT Skins](https://surge-synth-team.org/surge-xt/skins/authoring/)

## Samples

- [Skins for learning in the Surge XT source](https://github.com/surge-synthesizer/surge/tree/d6ee07b9349ec8daa393afb79bfa502af3abc951/resources/data/skins/Tutorials)

## Original software

- Surge XT

## Related formats

- [Scalable Vector Graphics](../s/scalable-vector-graphics.md)

## Technical specification

The root element has the attributes `name`, `category`, `author`, `authorURL` and `version`. The version is a whole number; Surge XT takes only 2 and refuses the older 1. The root element has three parts:

| Element | Contents |
|---|---|
| `globals` | `color` gives a named colour a value, `image` puts a file in place of a built-in picture, `defaultimage` names a folder with pictures |
| `component-classes` | own kinds of controls |
| `controls` | `control` moves or changes one part of the window by its name, `group` moves several together |

- The program has a full look built in. A skin only says what is different, so an empty one is valid.
- Built-in pictures are called `bmp` and five digits, for instance `bmp00113.svg`. A file of that name in the folder of `defaultimage` takes its place. In spite of the name they are SVG. The program also takes PNG files of that name, though the lessons say it doesn't.
- A control with several states has them one below the other in one picture. There can be more pictures for the mouse above it.
- Colours are written `#RRGGBB` or as the name of another colour.
- Pictures can be PNG as well; one of the lessons shows how.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Surge XT, SkinSupport.cpp](https://github.com/surge-synthesizer/surge/blob/d6ee07b9349ec8daa393afb79bfa502af3abc951/src/surge-xt/gui/SkinSupport.cpp)
- [Surge Synth Team, Developing Surge XT Skins](https://surge-synth-team.org/surge-xt/skins/authoring/)

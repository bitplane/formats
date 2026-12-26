---
id: flagmaker
name: "FlagMaker flag"
also_known_as: ["FLAG", "OVR"]
kinds: ["vector"]
extensions: ["flag", "ovr"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["andrewsarnold"]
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

# FlagMaker flag

Flags of FlagMaker, a free program that builds a flag from a division into fields and any number of shapes on top. The file is plain text. An `.ovr` file holds one shape that a user has added.

## How to recognise it

Text that begins with `name=`, followed by `ratio=` and `gridSize=`.

## Versions and variants

- FlagMaker 2 is the first FlagMaker written anew in Java, so that it runs on other systems too
- Older files use `size1`, `size2` and so on for the numbers of a shape. Newer ones use names such as `X`, `Y` and `Width`. FlagMaker 2 reads both

## What opens it

| Program | What it does |
|---|---|
| FlagMaker 2 (Java, open) | makes and opens the flags, saves SVG and PNG |

## Documentation

The source is the description:

- [`FileHandler.java`](https://github.com/psy-q/FlagMaker-2/blob/70910749feee3236526ebe1fba5d233c4f7f69fd/FlagMaker/src/flagmaker/Files/FileHandler.java): reads and writes both kinds
- [`Flag.java`](https://github.com/psy-q/FlagMaker-2/blob/70910749feee3236526ebe1fba5d233c4f7f69fd/FlagMaker/src/flagmaker/Data/Flag.java) and [`OverlayFactory.java`](https://github.com/psy-q/FlagMaker-2/blob/70910749feee3236526ebe1fba5d233c4f7f69fd/FlagMaker/src/flagmaker/Overlays/OverlayFactory.java): the fields and the shapes

## Samples

- `Presets` in [FlagMaker 2.0.1](https://archive.org/details/flagmaker2.0.1): flags of many countries, and one `.ovr` in `Custom`

## Original software

- [FlagMaker 2.0.1](https://archive.org/details/flagmaker2.0.1) at the Internet Archive; needs Java 8
- [FlagMaker 2](https://github.com/psy-q/FlagMaker-2), a copy of the source. The first address, `github.com/andrewsarnold/FlagMaker-2`, no longer answers

## Related formats

None known.

## Technical specification

The file has groups of lines with an empty line between them. Each line is a name, `=` and a value.

**First group:** the flag.

| Name | Value |
|---|---|
| `name` | name of the flag |
| `ratio` | height and width, such as `5:7` |
| `gridSize` | height and width of the grid on which shapes are placed |

**Second group:** the fields. Its first line is `division`.

| Name | Value |
|---|---|
| `type` | `fesses`, `pales`, `bends forward`, `bends backward`, `bends both` or `grid` |
| `color1` to `color3` | colours as RRGGBB, without `#` |
| `size1` to `size3` | parts of the width or height. A grid uses the first two |

**Each further group:** one shape, in the order of drawing. Its first line is `overlay`.

| Name | Value |
|---|---|
| `type` | kind of shape |
| `X`, `Y`, `Width`, `Height`, `Size` | place and size on the grid |
| `Color`, `Stroke`, `StrokeColor`, `StrokeCurved` | filling and edge |
| `Rotation`, `CountX`, `CountY`, `SkewX`, `SkewY` | for the shapes that need them |

The plain shapes are `border`, `box`, `checkerboard`, `cross`, `diamond`, `ellipse`, `fimbriation backward`, `fimbriation forward`, `half ellipse`, `half saltire`, `line`, `line horizontal`, `line vertical`, `pall`, `quadrilateral`, `rays`, `ring`, `saltire` and `triangle`. `flag` and `image` put in another flag or a picture file. `repeater lateral`, `repeater radial` and `transformer` change the shape that comes next. About a hundred emblems, such as `albania`, have names of their own.

**An `.ovr` file** has `name=`, `width=`, `height=` and `path=`, whose value is a path as in [SVG](../s/scalable-vector-graphics.md).

## Open questions and notes

- The date of the first version

## Sources

- Date: no source
- [`FileHandler.java`](https://github.com/psy-q/FlagMaker-2/blob/70910749feee3236526ebe1fba5d233c4f7f69fd/FlagMaker/src/flagmaker/Files/FileHandler.java)
- [`Flag.java`](https://github.com/psy-q/FlagMaker-2/blob/70910749feee3236526ebe1fba5d233c4f7f69fd/FlagMaker/src/flagmaker/Data/Flag.java)
- [`OverlayFactory.java`](https://github.com/psy-q/FlagMaker-2/blob/70910749feee3236526ebe1fba5d233c4f7f69fd/FlagMaker/src/flagmaker/Overlays/OverlayFactory.java)

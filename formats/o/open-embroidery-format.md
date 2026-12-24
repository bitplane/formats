---
id: open-embroidery-format
name: "Open Embroidery Format (OED, OEF)"
also_known_as: ["OEF", "OED"]
kinds: ["vector"]
extensions: ["oed", "oef"]
mime_types: ["application/vnd.oef.design+zip", "application/vnd.oef.font+zip"]
platforms: []
developers: ["LambdaCoffie LLC"]
first_released: "2026"
date_basis: "sourced"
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

# Open Embroidery Format (OED, OEF)

An open format for embroidery that can still be edited, by LambdaCoffie, the makers of ThreadReady. `.oed` is a design and `.oef` a font. Both are ZIP files with JSON inside. They keep the shapes and how each is to be sewn, and can also keep the finished stitches.

It is a draft: version 0.1, dated 4 November 2026.

## How to recognise it

- a ZIP: `PK` 03 04 at byte 0
- the first entry is called `mimetype` and isn't packed, so that name is at byte 30, and at byte 38 is `application/vnd.oef.design+zip` or `application/vnd.oef.font+zip`

## Versions and variants

| Ending | Holds | Main part |
|---|---|---|
| `.oed` | a design | `design.json` |
| `.oef` | a font | `font.json` |

## What opens it

| Program | What it does |
|---|---|
| [open-embroidery-format](https://github.com/LambdaCoffieLLC/open-embroidery-format) (Apache-2.0) | the makers' own libraries, in TypeScript and Rust |
| [ThreadReady](https://threadready.com/oef) | the makers' program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Specification](https://github.com/LambdaCoffieLLC/open-embroidery-format/blob/4cd711bc166d4be9286d813e8504a1fdb78c9422/spec/SPEC.md) (CC BY 4.0), with JSON schemas in the same repository
- [The makers' page](https://threadready.com/oef)

All commits of the repository are marked as written with Claude. The specification is the makers' own, so it is the source for this format all the same.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Needlework Source Design (NSD)](../n/needlework-source-design.md): another open design format of 2026.
- [tarz-text embroidery font (TZF)](../t/tarz-text-embroidery-font.md): another open embroidery font.
- [Oklahoma Embroidery OEF](../o/oklahoma-oef-embroidery.md) has the ending `.oef` too and is another format.
- A font can be marked as made from an Embrilliance `.bx` file.

## Technical specification

### Container

A ZIP with stored or deflated entries. ZIP64 and encryption are not allowed.

| Part | Holds |
|---|---|
| `mimetype` | the type; first and stored |
| `manifest.json` | version (`oef`: "0.1"), type, program, list of parts and extensions |
| `metadata.json` | title, author and so on |
| `design.json` or `font.json` | the design or the font |
| `stitches.bin` | stitches in packed form |
| `thumbnail.png`, `previews/`, `assets/` | pictures and other files |
| `extensions/` | a folder for each program that adds its own data |

### Design

`design.json` must have `unitsPerMm`, `threads` and `objects`. It can have a hoop, limits, fabric, stabilizer, machine, defaults and the stitches of the whole design. The middle of the hoop is 0,0 and y goes down. Shapes are written as SVG paths with only the commands M, L, C, Q and Z.

The objects are sewn in the order of the list:

| Type | What it is |
|---|---|
| `run` | a line of stitches |
| `satin` | a column, given by its two edges with optional rungs, or by a middle line and a width |
| `fill` | a filled shape: tatami, contour, spiral, radial, stipple or motif |
| `applique` | a piece of cloth, with its placement, tack-down and cover stitches |
| `lettering` | a text with its font and its line, arc or path |
| `stitches` | ready stitches |
| `group` | more objects, with a transform |

Any object can also have a thread, a transform, places to start and end, tie stitches, a trim, a stop, underlay and pull compensation.

### Stitches

A list of steps: `color`, `stitch`, `jump`, `trim`, `stop` and `sequin`. Places are absolute. Stored stitches carry a SHA-256 sum of the object they were made from, so that a reader can tell if they are out of date.

In `stitches.bin` each step is a tag byte and its data:

| Tag | Step | Data |
|---|---|---|
| 1 | stitch | count, then that many points |
| 2 | jump | count, then points |
| 3 | sequin | count, then points |
| 4 | trim | |
| 5 | stop | |
| 6 | colour | number of the thread |

Counts are LEB128 numbers without sign, up to 5 bytes. A point is the difference in x and y from the point before, as zigzag LEB128 numbers. The first is counted from 0,0.

### Font

`font.json` must have `unitsPerMm`, `family`, `kind` (object, stitch or hybrid), `metrics` with a reference height, `threads` and `glyphs`. It can have spacing, kerning pairs, rules for joining letters, and several sizes. A glyph has a name, its Unicode characters, its width, places to start and end, and objects, or stitches for each size, or both. The point 0,0 is on the base line at the left edge.

## Open questions and notes

- The format is a draft, so later versions may change any of this.

## Sources

- Date: <https://github.com/LambdaCoffieLLC/open-embroidery-format/blob/4cd711bc166d4be9286d813e8504a1fdb78c9422/CHANGELOG.md> (first draft on 4 November 2026)
- [Specification](https://github.com/LambdaCoffieLLC/open-embroidery-format/blob/4cd711bc166d4be9286d813e8504a1fdb78c9422/spec/SPEC.md)
- [The makers' page](https://threadready.com/oef)

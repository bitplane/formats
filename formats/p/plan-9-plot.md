---
id: plan-9-plot
name: "Plan 9 plot"
also_known_as: []
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Plan 9"]
developers: ["Bell Labs"]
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

# Plan 9 plot

Drawings as lines of text, for the program `plot` of the operating system Plan 9. Each line is one instruction, such as `line`, `move` or `circle`, with numbers after it.

## How to recognise it

No fixed beginning was found: it is plain text. Many files should start with an `o` (open) line.

## Versions and variants

No versions were found. The manual page in 9front, a later branch of Plan 9, describes the same language.

## What opens it

| Program | What it does |
|---|---|
| `plot`, in Plan 9 (open source) | draws the file on the screen |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Plan 9 manual: plot(6)](https://9p.io/magic/man2html/6/plot)
- [9front manual: plot(6)](https://man.9front.org/6/plot)

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [UNIX Plot Format](../u/unix-plot-format.md): the binary format with the same name
- [Plan 9 image](../p/plan-9-image.md)

## Technical specification

Values are separated by spaces, tabs or commas and can have decimals. A `:` starts a comment. Letters added to an instruction are ignored, so `li` and `line` mean the same. An instruction with numbers goes on over several lines until the next one begins.

| Instruction | Meaning |
|---|---|
| `o`, `cl` | open and close the drawing |
| `e` | start another frame |
| `m x y`, `rm dx dy` | move to a point, or by a distance |
| `poi x y` | one point |
| `v x y`, `rv dx dy` | line from the current point |
| `li x1 y1 x2 y2` | line between two points |
| `t text` | text at the current point |
| `a`, `ci`, `di` | arc, circle and filled circle |

The manual page has the full list.

## Open questions and notes

None recorded yet.

## Sources

- <https://9p.io/magic/man2html/6/plot>
- <https://man.9front.org/6/plot>
- Date: no source

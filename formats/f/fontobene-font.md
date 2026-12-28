---
id: fontobene-font
name: "FontoBene"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "vector"]
extensions: ["bene"]
mime_types: []
platforms: ["any"]
developers: ["Danilo Bargen", "U. Bruhin"]
first_released: "2017"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# FontoBene

A font of strokes for text on circuit boards. The machines that make them draw lines and arcs, and outlines with Bézier curves do not suit them. The file is text, and its form was taken from the fonts of the drawing program LibreCAD.

## How to recognise it

The file is UTF-8 text. A section `[format]` near the start has the line `format = FontoBene`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| LibrePCB | design of circuit boards, uses such a font for its text |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The FontoBene font format, version 1.0.0](https://github.com/fontobene/fontobene/blob/66cf3214be672ef16fd86e2e16c7c414cbf2248d/SPECIFICATION.md)

## Samples

- [fontobene-fonts](https://github.com/fontobene/fontobene-fonts)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

A line that starts with `#` is a remark. The header has three sections with lines `name = value`:

| Section | Names |
|---|---|
| `[format]` | `format`, `format_version` |
| `[font]` | `id`, `name`, `version`, `license`, and if wanted `description`, `author`, `letter_spacing`, `line_spacing`, `monospace_width` |
| `[user]` | anything |

A line `---` ends the header. Then come the letters, with an empty line between them. The first line of a letter is its Unicode number in square brackets, with at least four hexadecimal digits, and may show the letter after it:

    [00C2] Â
    @0041
    1.5,11.5;3,13;4.5,11.5

The lines below it have to come in this order:

1. `@0041` puts in another letter. That letter has to come earlier in the file.
2. `x,y;x,y;…` is a line from point to point.
3. `~3.6` is extra space after the letter. If a letter that was put in has such a line too, the last one counts.

**Coordinates.** x goes right and y goes up. The baseline is 0 and capitals are 9 high, whatever size the text will have. Spaces are in the same unit. `letter_spacing` is 0 and `line_spacing` 9 if they are not given.

**Arcs.** A third number at a point turns the line to the next point into an arc. 9 stands for 180 degrees, so 4.5 is a quarter of a circle. Above 0 the arc goes against the clock, below 0 with it. An arc can have 180 degrees at most.

The width of the stroke is not in the file. In a font with `monospace_width`, each letter is centred in a box of that width.

## Open questions and notes

- The example for the letter B in the description does not fit its own rule. Its arcs are said to be on the right side, but with a positive number for arcs against the clock they would be on the left.
- The document calls itself "work in progress" in its first drafts. Version 1.0 came out in November 2018.

## Sources

- Date: [history of the specification](https://github.com/fontobene/fontobene/commits/66cf3214be672ef16fd86e2e16c7c414cbf2248d/SPECIFICATION.md): first draft in September 2017. It also names the two writers
- [The FontoBene font format, version 1.0.0](https://github.com/fontobene/fontobene/blob/66cf3214be672ef16fd86e2e16c7c414cbf2248d/SPECIFICATION.md)

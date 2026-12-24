---
id: tarz-text-embroidery-font
name: "tarz-text embroidery font (TZF)"
also_known_as: ["TZF"]
kinds: ["vector"]
extensions: ["tzf"]
mime_types: []
platforms: []
developers: ["TerminalDZ"]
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
needs: []
---

# tarz-text embroidery font (TZF)

A font for embroidery, with each letter already cut into the pieces that are sewn: satin columns, filled shapes and lines. It belongs to `tarz-text`, the open text library of the program Tarz Studio, and was made with Arabic in mind: each letter can have a place where the thread comes in and one where it leaves, so joined letters can be sewn without a cut.

## How to recognise it

The text `TZF1` at byte 0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [tarz-text](https://github.com/TerminalDZ/tarz-text) (Rust, MIT) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [tarz-text: `tzf.rs`](https://github.com/TerminalDZ/tarz-text/blob/425de4a136434bed874a237eaf6576a5c97fa02b/src/tzf.rs): the format's own reader and writer, with comments

One search found no other reader. The files and commits of the repository have no marks of AI tools.

## Samples

- [tarz-text: `assets`](https://github.com/TerminalDZ/tarz-text/tree/425de4a136434bed874a237eaf6576a5c97fa02b/assets): the 25 fonts that come with the library. Not opened here.

## Original software

None recorded yet.

## Related formats

- [Open Embroidery Format (OED, OEF)](../o/open-embroidery-format.md): another open embroidery font.
- [Wilcom ESA embroidery font](../w/wilcom-esa-embroidery-font.md): a closed one.

## Technical specification

The four bytes `TZF1`, then one raw DEFLATE stream (without zlib header) that unpacks to a JSON text.

| Member | Meaning |
|---|---|
| `version` | 1; the reader refuses others |
| `font_id` | name of the font |
| `units_per_em` | font units to the em |
| `ref_units` | height that gives the size of the font, in font units: of the letter alef for Arabic, of the capitals for Latin |
| `ref_size_mm` | size it was made for; 20 |
| `max_satin_mm` | widest satin column |
| `glyphs` | the letters, sorted by `gid` |

A glyph has `gid`, its number in the font, and `pieces`, in the order they are sewn. For Arabic letters it can have `left`, where the thread leaves, and `right`, where it comes in, each as x and y.

A piece has its kind in `t`:

| `t` | Members |
|---|---|
| `satin` | `a` and `b`, the two edges; point number i of one is across from point i of the other |
| `fill` | `rings`: the outer line, then holes |
| `run` | `pts`: the line |

A list of points is one flat list of whole numbers, x and y in turn, each the difference from the point before. The first is counted from 0,0. The unit is the font unit, with x going right, y going down and 0,0 on the base line.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/TerminalDZ/tarz-text/blob/425de4a136434bed874a237eaf6576a5c97fa02b/CHANGELOG.md> (version 1.0.0 is of 18 November 2026)
- [tarz-text: `tzf.rs`](https://github.com/TerminalDZ/tarz-text/blob/425de4a136434bed874a237eaf6576a5c97fa02b/src/tzf.rs)

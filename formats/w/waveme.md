---
id: waveme
name: "Waveme timing diagram"
also_known_as: ["WaveMe"]
kinds: ["vector"]
extensions: ["xml"]
mime_types: []
platforms: []
developers: []
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "developer", "platform", "second reader"]
---

# Waveme timing diagram

Timing diagram of Waveme, a free program that draws the signals of digital circuits as waves. The file is XML and holds the levels of each signal, not finished lines.

## How to recognise it

XML with the root element `Diagram`, which has attributes such as `Background_color` and `Version`, and inside it `Waveforms` and `Data`.

## Versions and variants

The example has `Version="2.4"`. Settings for new diagrams are kept in a file `defaults.xml`.

## What opens it

| Program | What it does |
|---|---|
| [Waveme](https://waveme.weebly.com/) | free; the original program. It exports BMP, PDF, PNG, SVG and TIFF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Waveme](https://waveme.weebly.com/), the site of the program, which explains the kinds of signals.
- [signals.xml](https://github.com/ximon/Hot-tub-remote/blob/6a1b9a0a186d3d20cbcc7f6f1b98084631c68b83/signals.xml), a diagram of a remote control. The section below was read from it.

## Samples

- [Hot-tub-remote](https://github.com/ximon/Hot-tub-remote/blob/6a1b9a0a186d3d20cbcc7f6f1b98084631c68b83/signals.xml), one diagram.

## Original software

Waveme.

## Related formats

None known.

## Technical specification

| Element in `Diagram` | Holds |
|---|---|
| `Title` | title of the diagram |
| `Dimensions` | `Width`, `Height`, `X`, `Y` |
| `Grid` | the grid behind the waves |
| `Ruler` | number and width of the units, larger and smaller marks, position |
| `Waveforms` | height of a wave, space between waves, place of the names, and colours for the levels D, H, L, X and Z |
| `Gaps` | gaps in the time axis |
| `Arrows` | how arrows across and along are drawn |
| `Labels` | how labels are drawn |
| `Data` | the signals |

`Data` holds one `Row` for each line of the diagram. Its `Type` is `Signal`, `Auto_signal` or `Spacer_row` in the example. The program also has buses and automatic buses, whose names in the file were not seen.

| Element in `Row` | |
|---|---|
| `Name` | name of the signal |
| `Segment` | a stretch of time: `Level_units` its length, `Trans_units` the length of the slope, `Value` the level, `H`, `L` or `Empty` |
| `Label` | a text on the wave |
| `Arrow` | an arrow, for example with `Type="Across"` |

`Value_lines` after the rows holds straight lines through the diagram.

Colours are names or `rgb(r, g, b)`. A font is one text with values separated by semicolons, for example `0;-15;…;Arial`. The order looks like that of the font record of Windows, with the name at the end.

## Open questions and notes

- The layout was read from one file and the pages of the program. No description by the author was found

## Sources

- Date: no source
- [Waveme](https://waveme.weebly.com/)
- [signals.xml](https://github.com/ximon/Hot-tub-remote/blob/6a1b9a0a186d3d20cbcc7f6f1b98084631c68b83/signals.xml)

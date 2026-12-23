---
id: symbian-mif-icons
name: "Symbian MIF icons"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["mif"]
mime_types: []
platforms: ["Symbian S60"]
developers: []
first_released: "~2005"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["symbianMachineReadableeGraphic"]
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "specification", "samples", "original software", "reverse engineering"]
---

# Symbian MIF icons

No description yet.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| svgb2svg (open source, Qt) | depth unclear: turns SVGB drawings into SVG; whether it takes a whole .mif file was not confirmed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Notes: the wrapper is described in miftool's notes: a "B##4" table of addresses and "C##4" entries holding SVGB drawings

## Samples

- miftool's notes name a public theme file to take one from

## Original software

- Best starting point available: nothing found yet

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- easy: cut out the C##4 entries and pass each to the open SVGB decoder. miftool itself is notes only so far, no code

## Sources

- Date: no source
- <https://sourceforge.net/projects/svgb2svg/>
- <https://github.com/bodqhrohro/miftool>

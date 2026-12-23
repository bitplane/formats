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
status: researched
needs: ["date", "specification", "samples", "original software"]
---

# Symbian MIF icons

A file with many icons for Symbian S60 phones. Themes and programs use it.

## How to recognise it

Files start with `B##4` (`42 23 23 34`).

## Versions and variants

None recorded.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| svgb2svg (open source, Qt) | depth unclear: turns SVGB drawings into SVG; whether it takes a whole .mif file was not confirmed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [miftool](https://github.com/bodqhrohro/miftool): notes on the layout, worked out from one file

## Samples

The miftool notes name a theme that has such a file.

## Original software

`mifconv.exe`, from a development kit for the phones, made the files, say the miftool notes. No copy was found.

## Related formats

- [SVGB](../s/svgb.md): the icons inside
- [Symbian NVG](../s/symbian-nvg.md): the later kind of icon

## Technical specification

The file starts with a table of places. Each entry it points to starts with `C##4`, gives its length and holds one icon. The icons are SVGB files, a compact form of SVG.

## Open questions and notes

- miftool has only notes, no program. A reader could take out each entry and pass it to svgb2svg.

## Sources

- Date: no source
- <https://sourceforge.net/projects/svgb2svg/>
- <https://github.com/bodqhrohro/miftool>

---
id: epson-gl2
name: "Epson GL/2"
also_known_as: ["EPSON GL/2 mode", "Epson GL", "GLlike", "LJ4GL2"]
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Epson"]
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
needs: ["date", "samples"]
---

# Epson GL/2

Epson's version of HP-GL/2, the plotter language of Hewlett-Packard, for its laser printers. It lets a printer stand in for a plotter: the data moves pens over the page and draws lines, curves and text. It has all commands of the GL/2 mode of the HP LaserJet 4, some older HP-GL commands, and two commands of its own.

## How to recognise it

Data for the mode looks like [HP-GL/2](../h/hp-gl.md): text commands of two letters. Nothing marks it as Epson's.

## Versions and variants

The printer's menu offers two kinds:

| | LJ4GL2 | GLlike |
|---|---|---|
| Works like | GL/2 inside HP's LaserJet 4 | a plotter |
| Pens | Pen 0 and Pen 1 | Pen 0 to Pen 6 |
| Page | upright or sideways | sideways only |

## What opens it

| Program | What it does |
|---|---|
| Epson laser printers, such as EPL-5800 and EPL-N2120 | print the data, in the mode GL/2 |
| Any reader of HP-GL/2 | should show most of it, as nearly all commands are the same; none was tried |

## Documentation

- [EPL-N2120 reference guide, "GL/2 Menu"](https://support2.epson.net/manuals/english/page/epl_n2120/ref_g/CP_4.HTM) by Epson: the settings, and a table of the differences from HP's mode
- [EPL-5800 reference guide, "Command summary"](https://support2.epson.net/manuals/english/page/epl_5800/REF_G/APCOM_2.HTM) by Epson: the GL/2 commands inside the LaserJet mode
- [EPL-5800 reference guide, "Printer emulations"](https://support2.epson.net/manuals/english/page/epl_5800/REF_G/APCOM_1.HTM) by Epson

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [HP-GL](../h/hp-gl.md): the language that it follows
- [ESC/Page (Epson)](../e/esc-page-epson.md): Epson's own page language for laser printers

## Technical specification

The commands are those of HP-GL/2. By Epson's table the GLlike mode differs in these points, among others:

- The unit of the plotter is 1/1021 inch, not 1/1016 inch.
- `DT` without a second parameter also draws the sign that ends a label.
- The command `ESC %#A`, which goes back to PCL, isn't supported.

## Open questions and notes

- The guides that were opened don't name the two commands that Epson added.

## Sources

- Date: no source
- [EPL-N2120 reference guide, "GL/2 Menu"](https://support2.epson.net/manuals/english/page/epl_n2120/ref_g/CP_4.HTM)
- [EPL-5800 reference guide, "Command summary"](https://support2.epson.net/manuals/english/page/epl_5800/REF_G/APCOM_2.HTM)
- [EPL-5800 reference guide, "Printer emulations"](https://support2.epson.net/manuals/english/page/epl_5800/REF_G/APCOM_1.HTM)

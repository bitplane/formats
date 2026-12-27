---
id: pci-rst
name: "PCI representation style table (RST)"
also_known_as: ["RST", "Works ASCII RST"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["rst"]
mime_types: []
platforms: ["Windows"]
developers: ["PCI Geomatics"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples"]
---

# PCI representation style table (RST)

A text table that says how the objects of a map layer are drawn in PCI Geomatica and CATALYST: which symbol, line or fill belongs to which code. It has no map data of its own.

## How to recognise it

The first line is `GDBRST 1.0 Representation Style Table`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| CATALYST Professional | reads and writes the format (closed) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CATALYST, RST](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N274.html): the maker's own description of the syntax.

## Samples

None recorded yet.

## Original software

- [CATALYST Professional](https://catalyst.earth/about/), the program of today, by PCI Geomatics: closed; the page has a form to ask for a free trial
- Geomatica, the program before it. It came out in 2000 and joined EASI/PACE, OrthoEngine, SPANS, PAMAP and ACE, [says Earth Observation Magazine](https://www.eomonline.com/Common/Archives/Sep00/paul.htm). No copy was found

## Related formats

- [GDB Text Export (GTE)](../p/pci-gte.md): can hold such a table inside.

## Technical specification

Text. Lines starting with `#` are comments. The parts, in this order:

| Part | Content |
|---|---|
| `Table <name>` | Name of the table |
| `Symbols <file>` | File with the symbols |
| `Groups` | One line for each group: its number and a description, with a comma between |
| `Repcodes` | The styles |
| `EndTable` | End |

A style starts with one line of six values with commas between: code, part number, group, kind of drawing, priority and description. Below it come its settings as `<name> = <value>`, one on each line, as many as the kind of drawing needs. A code may have several parts, so that one line on the map can be drawn from a few strokes.

The objects of a map layer carry the code (`RepCode`) as an attribute. A file holds one table.

## Open questions and notes

- The names of the settings and the numbers for the kinds of drawing aren't on the page that was opened.
- Not to be confused with reStructuredText, a text format with the same ending.

## Sources

- Date: no source
- [CATALYST, RST](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N274.html)
- [CATALYST, about](https://catalyst.earth/about/)
- [Earth Observation Magazine, September 2000](https://www.eomonline.com/Common/Archives/Sep00/paul.htm)

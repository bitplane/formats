---
id: pci-gte
name: "GDB Text Export (GTE)"
also_known_as: ["GTE"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["gte"]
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

# GDB Text Export (GTE)

A text form of the map layers in PCI Geomatica and its successor CATALYST. It can carry several layers with their projection, their attributes, their points and lines, and the table that says how to draw them.

## How to recognise it

The first line is `GTE_VERSION 1.0`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| CATALYST Professional | reads and writes the format (closed) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CATALYST, GDB Text Export](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/GTE.html): the maker's own description of the whole syntax.

## Samples

None recorded yet.

## Original software

- [CATALYST Professional](https://catalyst.earth/about/), the program of today, by PCI Geomatics: closed; the page has a form to ask for a free trial
- Geomatica, the program before it. It came out in 2000 and joined EASI/PACE, OrthoEngine, SPANS, PAMAP and ACE, [says Earth Observation Magazine](https://www.eomonline.com/Common/Archives/Sep00/paul.htm). No copy was found

## Related formats

- [Generic ASCII Vector (GAV)](../p/pci-gav.md): the simpler text form of the same maker.
- [PCI representation style table (RST)](../p/pci-rst.md): the table of drawing styles, which can be stored inside a GTE file.
- [PCIDSK](../p/pcidsk.md): the maker's binary format for pictures and layers.

## Technical specification

Text, in which small and capital letters mean the same. Lines starting with `#` are comments, and empty lines don't count. After the first line come one or more segments; each segment is one layer:

| Part | Content |
|---|---|
| `Segment` | Start of the layer |
| `NAME=`, `DESCRIPTION=` | Its name and what it is |
| `ProjInfo` | Projection, may be left out: units, radii of the Earth, reference longitude and latitude, standard parallels, false origin, scale and so on |
| `Fields` | List of the attributes, each as `Field <index> "<name>" <type> <format>`; the first index is 0 |
| `GTELayerMetaData` … `GTEEndLayerMetaData` | Free data about the layer |
| `GTELayerRST` … `GTEEndLayerRST` | The table of drawing styles, only if the layer has one |
| `EndHeader` | End of the layer's header |
| `Record` … `EndRecord` | One object, repeated |
| `EndSeg` | End of the layer |

- **Types of attributes:** `Integer`, `Double`, `Float`, `String` and `CountedInt`. The last is a list with commas whose first number says how many follow: `3,5,7,9` is the list 5, 7, 9. An empty list is `0`.
- **Fields with a meaning:** `RepCodeField`, `GroupField`, `AngleField`, `HeightField` and `TextField` each give the index of the attribute that holds the drawing style, group, angle, height or text; −1 means none.
- **Object:** first the values of the attributes, then `Vertices <number>`, then one line `x, y, z` for each point.

At the end of the file there may be a block `GTEFileMetaData` … `GTEEndFileMetaData`.

## Open questions and notes

- The description doesn't say how a point, a line and an area are told apart.
- A search of public code for the first line found no other reader.

## Sources

- Date: no source
- [CATALYST, GDB Text Export](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/GTE.html)
- [CATALYST, about](https://catalyst.earth/about/)
- [Earth Observation Magazine, September 2000](https://www.eomonline.com/Common/Archives/Sep00/paul.htm)

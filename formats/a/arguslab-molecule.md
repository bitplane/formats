---
id: arguslab-molecule
name: "ArgusLab molecule (AGL)"
also_known_as: []
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["agl"]
mime_types: []
platforms: ["Windows"]
developers: ["Planaria Software"]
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

# ArgusLab molecule (AGL)

A molecule made with ArgusLab, a program for modelling molecules.

## How to recognise it

The file is XML with elements such as `molecule`, `atom` and `atomkey`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Jmol](https://github.com/BobHanson/Jmol-SwingJS/tree/d4af53b73b5ff900ae334df6bef6c137f12109f6) (Java, open) | reads atoms and bonds; the source calls its reader crude |

## Documentation

- [ArgusLab](https://bip.weizmann.ac.il/toolbox/structure/argus.htm) at the Weizmann Institute: maker, version 4.0.1 and what the program does
- [XmlArgusReader.java](https://github.com/BobHanson/Jmol-SwingJS/blob/d4af53b73b5ff900ae334df6bef6c137f12109f6/src/org/jmol/adapter/readers/xml/XmlArgusReader.java): the reader

## Samples

None recorded yet.

## Original software

- [ArgusLab](http://www.arguslab.com/arguslab.com/ArgusLab.html) for Windows, free, on the maker's page
- [arguslab.zip](https://web.archive.org/web/20151002184807/http://www.arguslab.com/arguslab.com/ArgusLab_files/arguslab.zip), the same file kept by the web archive in 2015

## Related formats

None known.

## Technical specification

| Element | Content |
|---|---|
| `molecule` | has a `name`, atoms and bonds |
| `atom` | `x`, `y`, `z`, `atsym` (element), `formalchg` (charge), `atomkey` (name of the atom) |
| `bond` | attribute `order`; an `atomkey` for each of its two atoms |
| `transformmat` | a matrix with the parts `e00`, `e01` and so on |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [XmlArgusReader.java](https://github.com/BobHanson/Jmol-SwingJS/blob/d4af53b73b5ff900ae334df6bef6c137f12109f6/src/org/jmol/adapter/readers/xml/XmlArgusReader.java)

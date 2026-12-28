---
id: fifa-rx3
name: "EA Sports RX3"
also_known_as: ["RX3"]
kinds: ["texture", "3D model or scene"]
extensions: ["rx3"]
mime_types: []
platforms: ["Windows", "PlayStation 3", "Xbox 360"]
developers: ["EA Sports"]
first_released: "<=2009"
date_basis: "sourced limit: release of FIFA 10 for consoles, which uses it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# EA Sports RX3

A container for textures and 3D models in the football games of the FIFA series, from about FIFA 10 on.

## How to recognise it

Not described in the sources opened here. The extension is `.rx3`.

## Versions and variants

| Kind | Sections inside | Games |
|---|---|---|
| hybrid | "RenderWare" and "rx3" | FIFA 10 for consoles, 2010 FIFA World Cup, FIFA 11 for PC, FIFA Online 3 with the old engine |
| plain | "rx3" only | FIFA 11 for consoles, FIFA 12 and later |

An older format, Rx2, has a RenderWare section only.

## What opens it

| Program | What it does |
|---|---|
| [fifea-toolkit](https://github.com/ViniMacacari/fifea-toolkit) | an open library (TypeScript) that reads and writes both kinds |
| [FIFA 3D Importer/Exporter](https://github.com/RexSE7EN/FIFA-3D-Importer-Exporter) | an open add-on for Blender; imports the models of FIFA 11 to 16 |

## Documentation

- [fifea-toolkit, `README.md`](https://github.com/ViniMacacari/fifea-toolkit/blob/57c41ac8083ee8b3afdce4098977c7246fad0fdc/README.md): the kinds and the games

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [FSH (EA Sports)](../f/fsh-ea-sports.md): older pictures from EA Sports

## Technical specification

Not described in the sources opened here. The source of fifea-toolkit has the reader.

## Open questions and notes

fifea-toolkit is a new version of the Visual Basic library FifaLibrary by tokke001.

## Sources

- Date: <https://en.wikipedia.org/wiki/FIFA_10>
- [fifea-toolkit, `README.md`](https://github.com/ViniMacacari/fifea-toolkit/blob/57c41ac8083ee8b3afdce4098977c7246fad0fdc/README.md)

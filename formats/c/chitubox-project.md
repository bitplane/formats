---
id: chitubox-project
name: "CHITUBOX project (CHITUBOX, CTP)"
also_known_as: ["ChiTuBox Basic project", "ChiTuBox Pro project"]
kinds: ["3D model or scene"]
extensions: ["chitubox", "ctp"]
mime_types: []
platforms: ["Windows"]
developers: ["CBD Technology"]
first_released: "<=2023"
date_basis: "sourced limit: [CHITUBOX Pro manual](https://docs.chitubox.com/en-US/chitubox-pro/latest/file) names `.ctp` the project file of 2023 and `.chitubox` the older one"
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

# CHITUBOX project (CHITUBOX, CTP)

Models set out on the plate of a resin 3D printer, with the supports that hold them. It is what the program CHITUBOX saves before it cuts the model into layers.

## How to recognise it

- `.ctp` starts with the number `AB231253` (hexadecimal, as the plugin below writes it).
- No mark is given for `.chitubox`.

## Versions and variants

| Ending | Program |
|---|---|
| `.chitubox` | CHITUBOX Basic, and older versions of Pro |
| `.ctp` | CHITUBOX Pro, "Project File 2023" |

## What opens it

| Program | What it does |
|---|---|
| CHITUBOX (closed) | the original program |
| [Chitubox Import Plugin](https://github.com/Open-Resin-Alliance/df-plugin-chitubox/blob/5c3b30493d2d2e01788558452bc3d8f1353ad950/README.md) (TypeScript, open) | brings models and supports of both kinds into the program DragonFruit |

## Documentation

- [CHITUBOX Pro manual, File](https://docs.chitubox.com/en-US/chitubox-pro/latest/file)
- [Chitubox Import Plugin](https://github.com/Open-Resin-Alliance/df-plugin-chitubox/blob/5c3b30493d2d2e01788558452bc3d8f1353ad950/README.md): notes on both layouts

## Samples

None recorded yet.

## Original software

- [CHITUBOX 1.7.0](https://archive.org/details/chitubox-1.7.0), September 2020, for Windows, macOS and Linux
- [CHITUBOX 1.9.5 and 2.3.1](https://archive.org/details/chitubox-basic-linux-installer-2.3.1), for Linux

None of them was opened for this page.

## Related formats

- [Chitubox sliced model (CTB, CBDDLP)](../c/chitubox-ctb-cbddlp.md) and [Chitubox PHZ sliced model](../c/chitubox-phz.md): the cut layers that go to the printer

## Technical specification

- `.chitubox`: a table with one entry for each model gives its file name, its place and pointers to its shape and supports. The shape is a plain list of triangles. Each support takes 72 bytes.
- `.ctp`: chunks with the numbers `54`, `55` and `56` (hexadecimal). The shape is a list of points and triangles that refer to them. Each support takes 48 bytes.

## Open questions and notes

- The plugin says that parts of the file are encrypted. It leaves them alone.

## Sources

- [CHITUBOX Pro manual, File](https://docs.chitubox.com/en-US/chitubox-pro/latest/file)
- [Chitubox Import Plugin](https://github.com/Open-Resin-Alliance/df-plugin-chitubox/blob/5c3b30493d2d2e01788558452bc3d8f1353ad950/README.md)

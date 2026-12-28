---
id: gms-tin
name: "GMS TIN (triangulated ground surface)"
also_known_as: ["TIN", "Triangular Irregular Network"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["tin"]
mime_types: []
platforms: ["Windows"]
developers: ["Aquaveo"]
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
needs: ["date"]
---

# GMS TIN (triangulated ground surface)

A TIN is a ground surface, or the surface of a layer of soil, made of triangles between measured points. This text format for it is used by the groundwater program GMS and by programs that exchange data with it. One file can hold several surfaces, each with a name and the number of a material.

## How to recognise it

The first line is the word `TIN`. The line `BEGT` starts each surface and `ENDT` ends it.

## Versions and variants

GLScene reads a second kind of `.tin` file, in which each line has nine numbers, the corners of one triangle, and nothing else. It is not known which program wrote such files.

## What opens it

| Program | What it does |
|---|---|
| ParFlow tools | read and write the format for exchange with GMS |
| Bezitopo | reads and writes it |
| GLScene | loads it as a model |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Paul Bourke: TIN](https://paulbourke.net/dataformats/tin/), a description of each line. It names Arcinfo as the origin.
- [Reader](https://github.com/LabHidro/ParFlow-EFDC/blob/ae904afa9352b1de727109ce31ad0816dface1b6/src/pftools/gmsreadTIN.c) and [writer](https://github.com/LabHidro/ParFlow-EFDC/blob/ae904afa9352b1de727109ce31ad0816dface1b6/src/pftools/gmswriteTIN.c) of the ParFlow tools, which speak of "gms TIN" files
- [Reader and writer of Bezitopo](https://github.com/phma/bezitopo/blob/c41833c1a17a181e816f59a7244ea42af1463c63/src/tintext.cpp)
- [Reader of GLScene](https://github.com/glscene/GLXEngine/blob/141a9e31c756ec6a965fe432f613c655712b2ecf/Source/GLS.FileTIN.pas)

## Samples

- [minimal.tin](https://github.com/serapeum-org/pyramids-mesh/blob/2842d979d3452a6d36ae7dd64688e12bed70c9b6/examples/data/minimal.tin), four points and two triangles
- [example.tin](https://github.com/TeamIndex3/WatershedSimulator/blob/6ab001a4b4f7afaf4facbba9ecb1afd5c550dfd0/PNG2Mesh/example.tin), with a line for the colour
- [Surface.tin](https://github.com/glscene/GLXEngine/blob/141a9e31c756ec6a965fe432f613c655712b2ecf/Assets/Model/Surface.tin), 737 points, from GLScene

## Original software

- [GMS](https://www.aquaveo.com/downloads-gms), Groundwater Modeling System, Windows, the maker's downloads; a [free trial](https://www.aquaveo.com/software/gms-groundwater-modeling-system-introduction) is offered

It was not opened for this page.

## Related formats

[TRI (Paul Bourke)](../t/tri-paul-bourke.md) and [VEF (vertices, edges, faces)](../v/vertex-edge-face.md) are other plain lists of points and triangles.

## Technical specification

Each line starts with a word, called a card. Numbers and words are parted by spaces.

| Card | Meaning |
|---|---|
| `TIN` | first line of the file |
| `BEGT` | start of a surface |
| `TNAM name` | name of the surface; may be missing |
| `TCOL` | known to Bezitopo, which skips it |
| `MAT id` | number of the material, usually the one below the surface; may be missing |
| `VERT n` | number of points; n lines follow |
| `TRI n` | number of triangles; n lines follow |
| `ENDT` | end of the surface |

A point has x, y, z and an optional 0 or 1. A 1 locks the point, so that a program does not move it. A triangle has the numbers of its three points, counter-clockwise. The first point has the number 1.

## Open questions and notes

- The description says Arcinfo in its heading, while the software that reads and writes the format calls it GMS. The TIN data of Arc/Info itself is a folder of binary files. How the two belong together is not known.
- The official description on the wiki of the maker of GMS (`www.xmswiki.com/wiki/TIN_Files`) refuses automatic readers and was not opened for this page.
- The description does not say where counting starts. Its example uses numbers from 1, and all three programs count that way.
- ParFlow expects the 0 or 1 behind every point. Bezitopo also takes points without it.

## Sources

- Maker, platform: [the maker's page on GMS](https://www.aquaveo.com/software/gms-groundwater-modeling-system-introduction)
- [Paul Bourke: TIN](https://paulbourke.net/dataformats/tin/)
- [Reader](https://github.com/LabHidro/ParFlow-EFDC/blob/ae904afa9352b1de727109ce31ad0816dface1b6/src/pftools/gmsreadTIN.c)
- [writer](https://github.com/LabHidro/ParFlow-EFDC/blob/ae904afa9352b1de727109ce31ad0816dface1b6/src/pftools/gmswriteTIN.c)
- [Reader and writer of Bezitopo](https://github.com/phma/bezitopo/blob/c41833c1a17a181e816f59a7244ea42af1463c63/src/tintext.cpp)
- [Reader of GLScene](https://github.com/glscene/GLXEngine/blob/141a9e31c756ec6a965fe432f613c655712b2ecf/Source/GLS.FileTIN.pas)

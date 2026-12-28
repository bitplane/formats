---
id: synfig-sif
name: "Synfig animation (SIF, SIFZ)"
also_known_as: ["Synfig canvas"]
kinds: ["animation", "vector"]
extensions: ["sif", "sifz", "sfg"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Synfig"]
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

# Synfig animation (SIF, SIFZ)

Drawings and animations of Synfig Studio, an open program for animation with lines, shapes and bones. The program works out the pictures between two set points in time.

## How to recognise it

A `.sif` file is XML with the root `<canvas>`. A `.sifz` file is the same, packed with gzip. A `.sfg` file is a ZIP file.

## Versions and variants

| Ending | What it is |
|---|---|
| `.sif` | plain XML |
| `.sifz` | packed with gzip; Synfig Studio saves this if nothing else is chosen |
| `.sfg` | ZIP file with a `.sif` file and the pictures and sounds that it needs |

Version 1.2 of the format came with Synfig Studio 1.4.

## What opens it

| Program | What it does |
|---|---|
| [Synfig](https://github.com/synfig/synfig) (Windows, macOS, Linux; open source) | the program itself, with a command line tool that makes films and pictures |

## Documentation

- [Sif Format](https://wiki.synfig.org/Sif_Format), in Synfig's wiki
- [SIF file format](https://synfig-docs-dev.readthedocs.io/en/latest/common/sif_file_format.html), for developers
- [`loadcanvas.cpp`](https://github.com/synfig/synfig/blob/83317696ffcb0ce11fe8fafc5e102096212f9fb8/synfig-core/src/synfig/loadcanvas.cpp), the reader

## Samples

[Files of the film *ufo potcake*](https://archive.org/details/ufo_potcake_film__synfig_project_file), packed in one `.tar.gz`. Its description says that the Synfig project is in it. It was not opened for this page.

## Original software

[Synfig](https://github.com/synfig/synfig), open source.

## Related formats

- [Pencil2D project (PCLX, PCL)](../p/pencil2d-project.md): another open animation program
- [Andor SIF](../a/andor-sif.md), [Intergraph SIF](../i/intergraph-sif.md), [NXEngine sprite information (SIF)](../n/nxengine-sif.md): other things with the ending `.sif`
- [Alpha System SFG picture](../a/alpha-system-sfg.md): another thing with the ending `.sfg`

## Technical specification

From Synfig's wiki. The wiki says that the program itself decides what the format is, and that nobody plans to freeze it.

The attributes of the first `<canvas>`:

| Name | Meaning | If missing |
|---|---|---|
| `version` | version of the format | |
| `width`, `height` | size in pixels | 480, 270 |
| `xres`, `yres` | pixels for each metre | 2835 |
| `view-box` | corners of the picture in Synfig's own units | -4 2.25 4 -2.25 |
| `antialias` | smoothing | 2 |
| `fps` | frames for each second | 24 |
| `begin-time`, `end-time` | start and end | 0 |
| `bgcolor` | background | 0.5 0.5 0.5 1.0 |

In it stand `name`, `desc`, `author` and `meta`, then `keyframe`, `defs`, `bones` and the layers. Each `layer` has a `type` and its values.

A file can show a drawing from another `.sif` file. It must not come back to itself on the way.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Sif Format](https://wiki.synfig.org/Sif_Format)
- [SIF file format](https://synfig-docs-dev.readthedocs.io/en/latest/common/sif_file_format.html)
- [`loadcanvas.cpp`](https://github.com/synfig/synfig/blob/83317696ffcb0ce11fe8fafc5e102096212f9fb8/synfig-core/src/synfig/loadcanvas.cpp)

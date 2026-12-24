---
id: needlework-source-design
name: "Needlework Source Design (NSD)"
also_known_as: ["NSD"]
kinds: ["vector"]
extensions: ["nsd"]
mime_types: ["application/vnd.nsd+json"]
platforms: []
developers: ["effepol"]
first_released: "2026"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Needlework Source Design (NSD)

An open design format for embroidery, made for the program NOVAstitch Designer. It is a JSON text that keeps the shapes, threads and settings. The stitches are not stored; a program makes them from the shapes. The specification is a draft of version 1.0.

## How to recognise it

A JSON text in UTF-8 without a byte order mark. The top object has `version`, `nova`, `threads` and `objects`.

## Versions and variants

None. `content` can be `design` or `presets`; a file with presets holds settings to use again and not a design.

## What opens it

| Program | What it does |
|---|---|
| [NOVAstitch Designer](https://github.com/effepol/NOVAstitch-designer) (GPL-3.0) | reads and writes |

About half of its commits are marked as written with an AI tool.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Specification](https://github.com/effepol/nsd-format/blob/26681e6079ea12d54b10a4f42c8ed59cc85fda57/SPEC.md) (CC BY 4.0), with a JSON schema (MIT) in the same repository

160 of the 221 commits of the repository are marked as written with an AI tool. The specification is the maker's own, so it is the source for this format all the same.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Open Embroidery Format (OED, OEF)](../o/open-embroidery-format.md): another open design format of 2026.

## Technical specification

Lengths are in millimetres and angles in degrees. The point 0,0 is the top left corner of the hoop, and y goes down.

| Member | Holds |
|---|---|
| `version` | 1 |
| `nova` | version of the schema, the program that wrote the file, and data of other programs under `ext` |
| `threads` | id, name, colour as `#rrggbb`, brand, code and weight |
| `objects` | the shapes, in the order they are sewn |
| `hoop` | name, width, height, shape (`rect` or `oval`), corner radius, outer size |
| `fabric`, `machine`, `options` | settings |
| `name`, `author`, `license`, `year` | about the design |
| `content`, `presets` | see above |

An object has an id, the id of its thread, its paths and its kind of stitch. A path is a list of nodes and a mark for closed. A node has a point `p` and the handles `i` and `o` of the curve on either side.

The kinds of stitch are `none`, `running`, `satin`, `fill`, `applique`, `layered3d` and `manual`. An object can also ask for a trim or a stop after it, tie stitches, a place to start and end, and to be locked or linked.

A program must keep data it doesn't know when it saves a file again.

## Open questions and notes

- The format is a draft, so later versions may change any of this.

## Sources

- Date: <https://github.com/effepol/nsd-format> (the repository was started in 2026)
- [Specification](https://github.com/effepol/nsd-format/blob/26681e6079ea12d54b10a4f42c8ed59cc85fda57/SPEC.md)

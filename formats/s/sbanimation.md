---
id: sbanimation
name: "SBAnimation text animation"
also_known_as: []
kinds: ["animation"]
extensions: ["sbanim"]
mime_types: []
platforms: ["Windows"]
developers: ["Ploaj"]
first_released: "2019"
date_basis: "sourced: the [code that reads and writes it](https://github.com/Ploaj/StudioSB/blob/d0b9d5ba0f40646fe091e94cfe4259731a5b24ff/StudioSB/IO/Formats/IO_SBAnimation.cs) was added in May 2019"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# SBAnimation text animation

Animations as text, written by StudioSB, a program for the models of the game Super Smash Bros. Ultimate. A file says when parts of a model are shown or hidden and how its materials change.

## How to recognise it

The first line is `#SBAnimation Version 1`. The second gives the number of frames, such as `FrameCount 420`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [StudioSB](https://github.com/Ploaj/StudioSB/blob/d0b9d5ba0f40646fe091e94cfe4259731a5b24ff/StudioSB/IO/Formats/IO_SBAnimation.cs) (MIT licence) | reads and writes it |

## Documentation

- [TrID: `sbanim`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/sbanim.trid.xml): the first bytes
- [StudioSB: `IO_SBAnimation.cs`](https://github.com/Ploaj/StudioSB/blob/d0b9d5ba0f40646fe091e94cfe4259731a5b24ff/StudioSB/IO/Formats/IO_SBAnimation.cs): the code that reads and writes the format

## Samples

- [`model.sbanim`](https://github.com/CSharpM7/SmashRun-Lite/blob/82090b5a5629bd6308c0e74cb85245a63f8b6847/romf/item/maximtomato/model/body/c00/model.sbanim) (492 bytes), from a modification of the game: two materials that change colour

## Original software

- [StudioSB](https://github.com/Ploaj/StudioSB), for Windows, with source code

## Related formats

None known.

## Technical specification

From the code of StudioSB. After the line with `FrameCount` come blocks, each with a head line, a line `{`, one line for each key, and a line `}`.

| Head line | A key |
|---|---|
| `visibility` and the name of a mesh | `frame : True` or `frame : False` |
| `material`, the name of a material and the name of a value | `frame : (x, y, z, w)`, four numbers |

The writer leaves out a key that has the same value as the one before. When it reads, the program also knows two lines without a block: `comment`, which it passes over, and `bone` with the name of a Maya `.anim` file for the movements.

## Open questions and notes

None.

## Sources

- [StudioSB: `IO_SBAnimation.cs`](https://github.com/Ploaj/StudioSB/blob/d0b9d5ba0f40646fe091e94cfe4259731a5b24ff/StudioSB/IO/Formats/IO_SBAnimation.cs)
- [TrID: `sbanim`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/sbanim.trid.xml)

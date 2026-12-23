---
id: gopro-gpr
name: "GoPro GPR"
also_known_as: []
kinds: ["camera raw"]
extensions: ["gpr"]
mime_types: []
platforms: []
developers: ["GoPro"]
first_released: "~2017"
date_basis: "estimate, with a sourced limit of <=2018"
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

# GoPro GPR

GPR (General Purpose Raw) is the raw photo format of GoPro's cameras. It is based on [DNG](../d/dng.md), with compression so that files are smaller.

## How to recognise it

Extension `.gpr`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| [gpr](https://github.com/gopro/gpr) (C, C++) | the makers' own library and tools |
| LibRaw | only when built with GoPro's and Adobe's libraries |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GPR introduction](https://github.com/gopro/gpr), GoPro

## Samples

None recorded yet.

## Original software

- GoPro cameras
- [gpr](https://github.com/gopro/gpr), source code

## Related formats

- [DNG](../d/dng.md): the format it is based on

## Technical specification

A DNG file with 12-bit pixels and its own compression. See GoPro's introduction.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/gopro/gpr>
- [libraw: `README.GoPro.txt`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/README.GoPro.txt)
- [GoPro: GPR introduction](https://github.com/gopro/gpr/blob/master/README.md)

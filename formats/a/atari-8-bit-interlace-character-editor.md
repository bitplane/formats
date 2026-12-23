---
id: atari-8-bit-interlace-character-editor
name: "Atari 8-bit Interlace Character Editor"
also_known_as: ["ICE"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["ice"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Bobby Clark"]
first_released: "2011"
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

# Atari 8-bit Interlace Character Editor

A set of letters for Atari 8-bit computers that has more colours than usual. Two fonts are shown in turn, so fast that their colours mix. The editor was written by Bobby Clark for a contest of the ABBUC club in 2011.

## How to recognise it

There is no signature. The first byte is the number of the screen mode, 0 to 31. The extension is `.ice`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: several modes told by the caller |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Manual of ICE 1.0](https://abbuc.de/%7Ebunsen/SW/Wettbewerb2011/manual/ice.pdf), with a description of the format by the author
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAtari8Ice`

## Samples

None recorded yet.

## Original software

- [ICE 1.0](https://abbuc.de/~bunsen/Ice.html), Atari 8-bit; it reads and writes the format

## Related formats

- [Atari 8-bit bitmap font](../a/atari-8-bit-bitmap-font.md) and [FontMaker FN2](../a/atari-8-bit-atari-fontmaker-fn2.md): the editor also reads and writes these, without colours
- [Super-IRG font](../a/atari-8-bit-super-irg-font.md): one of the same screen modes

## Technical specification

From the manual and RECOIL's source. The file has three parts:

- the number of the screen mode, one byte
- the colours for that mode; how many there are depends on the mode, for example 4 in mode 0 and 5 in mode 1
- two fonts of 1,024 bytes each

The manual lists the modes and which colours each one stores.

## Open questions and notes

None recorded yet.

## Sources

- Date: [ABBUC Software Contest 2011](https://abbuc.de/~bunsen/Ice.html) (version 1.0)
- [recoil: `recoil.fu` line 19179](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19179)
- [Manual of ICE 1.0](https://abbuc.de/%7Ebunsen/SW/Wettbewerb2011/manual/ice.pdf)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAtari8Ice`

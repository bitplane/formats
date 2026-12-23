---
id: painter-paper-grain
name: "Painter paper grain"
also_known_as: []
kinds: ["texture"]
extensions: ["pap"]
mime_types: []
platforms: ["Fractal Design Painter, Mac and Windows"]
developers: ["Fractal Design"]
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fractalDesignPainterPaperGrain"]
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# Painter paper grain

A library of paper textures for Fractal Design Painter. Each texture is a grey tile.

## How to recognise it

Begins `00 00 01 00 00` and has `00 00` then `FSPPFS` at offset 80. `FSPG` appears further in. From TrID, whose definition was made from 13 files.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

## Documentation

None found yet.

## Samples

- TrID's definition was made from 13 files; paper libraries ship with every Painter version

## Original software

- Fractal Design Painter 3 (1994); Windows 16-bit; not stated
- Where: Fractal Design Painter 3, 4 and 5 are on archive.org
- Best starting point available: a program that writes it

## Related formats

- [Painter RIFF](../p/painter-riff.md): the same program's picture format

## Technical specification

Not written yet.

## Open questions and notes

- a saved Mac resource file holding one or more grey tiles (FSPG parts) with their names
- the tiles are pictures, though used as texture
- Painter was first published in 1991 ([Wikipedia](https://en.wikipedia.org/wiki/Corel_Painter)); no source dates the paper file itself.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Fractal Design Painter Paper grain)
- <https://archive.org/details/fdp-2.0>

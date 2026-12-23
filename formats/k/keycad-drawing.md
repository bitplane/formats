---
id: keycad-drawing
name: "KeyCAD drawing"
also_known_as: ["KEY"]
kinds: ["vector"]
extensions: ["key", "sym"]
mime_types: []
platforms: ["Windows", "Macintosh"]
developers: ["SoftKey"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "KeyCAD"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# KeyCAD drawing

Drawings and symbols from KeyCAD, a cheap computer-aided design program that SoftKey sold for Windows and Macintosh. The kinds with the extensions [`.kcf`](../k/keycad-complete.md) and [`.kcw`](../k/keycad-deluxe.md) are other formats of the same family.

## How to recognise it

| First bytes | Version |
|---|---|
| `00 00 00 64` | 1 |
| `00 00 00 96` | 2 |

`.key` files seem to end with `01 90`. On a Macintosh the file type is `KEYS`.

## Versions and variants

Version 1 is the same on Windows and Macintosh. Version 2 for Windows is different but keeps the extension. Version 3 for Windows changed to `.kcw`.

## What opens it

No open reader was found.

## Documentation

- [ArchiveTeam wiki: KeyCAD](https://fileformats.archiveteam.org/wiki/KeyCAD)

## Samples

None found yet.

## Original software

- [KeyCAD at WinWorld](https://winworldpc.com/product/keycad/30-for-windows), version 3 for Windows (from dexvert's list)

## Related formats

- [KeyCAD Complete](../k/keycad-complete.md)
- [KeyCAD Deluxe](../k/keycad-deluxe.md)

## Technical specification

Not known. No description of the layout was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://fileformats.archiveteam.org/wiki/KeyCAD> (1993)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `KeyCAD drawing (v1.x)` (389 files)

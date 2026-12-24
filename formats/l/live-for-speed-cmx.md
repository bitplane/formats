---
id: live-for-speed-cmx
name: "Live for Speed car model (CMX)"
also_known_as: ["LFSCMX"]
kinds: ["3D model or scene"]
extensions: ["cmx"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["developer", "developer", "samples", "first released"]
---

# Live for Speed car model (CMX)

A car model from the racing simulation Live for Speed.

## How to recognise it

`4C 46 53 43 4D 58` ("LFSCMX") at the start.

## Versions and variants

None recorded.

## What opens it

No finished program that opens these files was found.

## Documentation

- [vasa-projekt: a reader in C#, from a study project](https://github.com/laadiim/vasa-projekt/blob/1e62bac5a685cf891f89f217fed750d2f3060475/SlimDXRenderer/ReaderCmx.cs)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CMX](../c/cmx.md): an unrelated format with the same ending

## Technical specification

Numbers are little-endian.

| Offset | Contents |
|---|---|
| 0 | "LFSCMX" |
| 9 | 1 for a car |
| 68 | number of light schemes, 32 bits |
| 76 | number of textures, 32 bits |
| 80 | number of objects, 32 bits |
| 84 | the light schemes, 72 bytes each, then the textures, 20 bytes each, then the objects |

An object is:

1. 20 bytes that the reader skips
2. number of textures, points and triangles, 16 bits each, and 2 bytes that the reader skips
3. textures, 8 bytes each
4. points, 36 bytes each: position as three 32-bit whole numbers, normal as 3 floats, 12 bytes that the reader skips
5. triangles, 8 bytes each: three 16-bit numbers of points in this object, counted from 0, and 2 bytes that the reader skips

## Open questions and notes

Everything here comes from one small reader. Most fields are unknown, and so is the unit of the positions.

## Sources

- [vasa-projekt: a reader in C#, from a study project](https://github.com/laadiim/vasa-projekt/blob/1e62bac5a685cf891f89f217fed750d2f3060475/SlimDXRenderer/ReaderCmx.cs)

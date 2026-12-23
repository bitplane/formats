---
id: zpng
name: "Zpng"
also_known_as: []
kinds: ["raster"]
extensions: ["zpng"]
mime_types: []
platforms: []
developers: ["Christopher A. Taylor"]
first_released: "<=2018"
date_basis: "sourced"
registry_ids:
  just_solve: "Zpng"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Zpng

A format for photos that loses nothing. Christopher A. Taylor wrote it in one evening to see if the Zstandard packing could beat [PNG](../p/png.md). The author does not expect others to use it.

## How to recognise it

The bytes `F8 FB` at the start.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| catid/Zpng | reads and writes; the author's own library and program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Zpng GitHub project](https://github.com/catid/Zpng)

## Documentation

- [Zpng: `zpng.cpp`](https://github.com/catid/Zpng/blob/master/zpng.cpp)

## Samples

None recorded yet.

## Original software

- [Zpng](https://github.com/catid/Zpng), free software

## Related formats

- [PNG](../p/png.md)

## Technical specification

Low byte first. After the signature come the width and the height, 16 bits each, then the number of values in a pixel (1 to 4) and the bytes in a value (1 or 2). Each colour is stored apart, as the difference from the pixel to the left, and the whole is packed with Zstandard.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Zpng>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Zpng), CC0
- <https://github.com/catid/Zpng>
- [Zpng: `zpng.cpp`](https://github.com/catid/Zpng/blob/master/zpng.cpp)

---
id: minolta-mdc
name: "Minolta MDC (RD-175)"
also_known_as: []
kinds: ["camera raw"]
extensions: ["mdc"]
mime_types: []
platforms: []
developers: ["Minolta"]
first_released: "1995"
date_basis: "sourced limit: the year of the camera"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["versions", "specification", "samples"]
---

# Minolta MDC (RD-175)

Raw pictures from the Minolta RD-175, a digital SLR camera of 1995 with three small sensors.

## How to recognise it

LibRaw knows the files by their size of 1,138,688 bytes. The extension is `.mdc`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| LibRaw | reads the raw picture, 1534×986 |
| ImageMagick | reads it through LibRaw |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found for the file format. LibRaw's source is the only description.

- [Minolta RD-175 on Wikipedia](https://en.wikipedia.org/wiki/Minolta_RD-175)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Minolta MRW](../m/minolta-mrw.md): the raw format of Minolta's later cameras

## Technical specification

From LibRaw's source. The file is 1,481 rows of 768 bytes after a header of 513 bytes, with 8 bits per value. The rows are not in the order of the picture: they come in groups of 82, and LibRaw puts them in place.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Minolta_RD-175>
- [libraw](https://github.com/LibRaw/LibRaw)

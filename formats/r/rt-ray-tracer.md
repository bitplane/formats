---
id: rt-ray-tracer
name: "RT ray tracer picture"
also_known_as: ["RT IMAGE file"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: ["Brian D. Watt"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# RT ray tracer picture

Pictures of RT, a private ray tracer that Acorn's document names Brian D. Watt as the author of, with a question mark. The pixels have 24 bits and are packed with run lengths.

## How to recognise it

Nothing in the file is described as a mark. ChangeFSI takes any file in a folder named `IMAGE` for one.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): a few lines

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. No page of the maker about it is known.

## Related formats

- [MTV ray tracer bitmap](../m/mtv-ray-tracer-bitmap.md), [QRT Ray Tracer bitmap](../q/qrt-ray-tracer-bitmap.md): plain pictures of other ray tracers that ChangeFSI reads

## Technical specification

A picture can have any size. A pixel has 8 bits each for red, green and blue, and equal pixels are packed as runs. The header and the codes were not found.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)

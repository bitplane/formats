---
id: gaia-hidden-jpeg
name: "Gaia hidden JPEG"
also_known_as: ["JPG/HIDDEN"]
kinds: ["raster"]
extensions: ["jpg"]
mime_types: []
platforms: ["Windows"]
developers: ["Gaia"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Gaia hidden JPEG

A JPEG file with 100 other bytes in front of it, used by the visual novel maker Gaia. Normal programs can't open it, though it ends in `.jpg`.

## How to recognise it

The file starts with the bytes 00 FF FD. A normal JPEG file starts with FF D8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageJPG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Gaia/ImageJPG.cs): the check and the place of the JPEG file

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for the maker's name together with "visual novel" and "PC game". No site of the maker is known.

## Related formats

- [JPEG](../j/jpeg.md): the format inside

## Technical specification

- Offset 0, 100 bytes: they start with 00 FF FD. GARbro doesn't use the rest.
- Offset 100: a whole [JPEG](../j/jpeg.md) file.

To open such a file, remove the first 100 bytes.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageJPG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Gaia/ImageJPG.cs)

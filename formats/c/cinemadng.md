---
id: cinemadng
name: "CinemaDNG"
also_known_as: []
kinds: ["camera raw"]
extensions: ["dng"]
mime_types: []
platforms: []
developers: ["Adobe"]
first_released: "2008"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples", "specification"]
---

# CinemaDNG

Adobe's format for unprocessed film from digital cinema cameras. Each frame is a [DNG](../d/dng.md) picture. The frames are single files in a folder, or are put together in one MXF file, with sound and notes about the recording.

## How to recognise it

There is no signature of its own. The folder kind has one `.dng` file for each frame.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Announcement | 14 April 2008 | Adobe says it is working on the format | [Wikipedia](https://en.wikipedia.org/wiki/CinemaDNG) |
| Pre-release | 10 September 2009 | First texts of the specification | as above |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/CinemaDNG>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DNG](../d/dng.md): the single frames
- [DPX](../d/dpx.md) and [Cineon](../c/cineon.md): other formats with one file for each frame of a film

## Technical specification

Not written yet.

## Open questions and notes

- a folder of DNG files, one per frame
- each opens as a DNG

## Sources

- Date: [Wikipedia: CinemaDNG](https://en.wikipedia.org/wiki/CinemaDNG)
- [im: `coders/dng.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/dng.c)

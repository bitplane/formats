---
id: tandyvision-image
name: "Tandyvision image"
also_known_as: []
kinds: ["raster"]
extensions: ["vga"]
mime_types: []
platforms: ["TRS-80/Tandy"]
developers: []
first_released: "~1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["tandyvisionImage"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Tandyvision image

A picture with 256 colours in the same layout as Tandyvision video files.

## How to recognise it

Files start with `56 AA`, the same as Tandyvision video (`.vid`).

## Versions and variants

The video files have the same header and hold many pictures instead of one.

## What opens it

| Program | What it does |
|---|---|
| na_eofdec | reads the video files; dexvert uses it for the pictures too |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MultimediaWiki: Tandyvision video](https://wiki.multimedia.cx/index.php/Tandyvision_video): the layout

## Samples

- [dexvert samples: tandyvisionImage](https://sembiance.com/fileFormatSamples/image/tandyvisionImage/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Low byte first. The width is at 12 and the height at 14. The palette starts at 18 with 256 colours of three bytes each. The pixels follow, one byte each, with no packing.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [na_eofdec 0.1.5](https://nihav.org/eofdec.html), file `src/input/decoders/tandyvid.rs`
- <https://wiki.multimedia.cx/index.php/Tandyvision_video>

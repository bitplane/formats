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

The video files (Tandyvision Video, `.vid`) have the same head and palette. Many pictures follow one another in them, up to the end of the file.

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

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `56 AA` |
| 2 | 10 | unknown |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | 2 | unknown |
| 18 | 768 | palette: red, green, blue for each of 256 colours, 0 to 63 |
| 786 | | pixels, one byte each, the top row first, not packed |

In a film the next picture follows without a gap. All pictures use the same palette. na_eofdec shows 15 pictures in a second; the file isn't known to tell the speed.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [na_eofdec 0.1.5](https://nihav.org/eofdec.html), file `src/input/decoders/tandyvid.rs`
- <https://wiki.multimedia.cx/index.php/Tandyvision_video>

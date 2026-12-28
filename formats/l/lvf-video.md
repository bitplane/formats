---
id: lvf-video
name: "LVF recording"
also_known_as: ["LVF"]
kinds: ["video"]
extensions: ["lvf"]
mime_types: []
platforms: ["security cameras"]
developers: []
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
needs: ["date", "samples", "original software", "documentation", "developer", "platform"]
---

# LVF recording

A recording of a camera with sound. It works like AVI, but with a time and flags at each picture.

## How to recognise it

The letters `LVFF` at the start, and a number of streams from 1 to 256 at offset 16.

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`lvfdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/lvfdec.c): reader

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for the name and for players of security recordings, which gave only the player of another maker, Swann. The reader names no maker or camera.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `LVFF` |
| 4 | 12 | unknown |
| 16 | 4 | number of streams, 1 or 2 |
| 20 | 1012 | unknown |
| 1032 | | head blocks |
| 2056 | | film |

**Head blocks:** name (4), size of the data (4), data. A name of 0 ends them.

| Name | Data |
| --- | --- |
| `00fm` | unknown (4), width (4), height (4), unknown (4), name of the packing (4) as in AVI |
| `01fm` | kind of sound (2) as in WAV, channels (2), samples in a second (2), unknown (8), bits of a sample (1) |

**Film:** blocks with a name (4), the size of the data (4), a time in milliseconds (4), flags (4), and the packed data. The time and the flags count as part of the size. `00dc` is a picture, `01wb` is sound. Flag 0x1000 marks a key picture. Blocks with other names are skipped. A size of 0xFFFFFFFF ends the film.

## Open questions and notes

- This rests on one reader. PNGCrushCS has a second one, which wasn't compared.
- What the letters LVF stand for wasn't found.

## Sources

- Date: no source
- [`lvfdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/lvfdec.c)

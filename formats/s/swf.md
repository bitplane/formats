---
id: swf
name: "SWF"
also_known_as: ["Shockwave Flash"]
kinds: ["vector"]
extensions: ["swf", "spl", "gfx"]
mime_types: []
platforms: []
developers: ["FutureWave Software", "Macromedia", "Adobe"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# SWF

The file format of Flash: drawings, animations, sound and small programs for the web. FutureWave made it for FutureSplash Animator, which became Macromedia Flash and later Adobe Flash.

## How to recognise it

| Start | Meaning |
|---|---|
| `FWS` | not packed |
| `CWS` | packed with zlib; from version 6 |
| `ZWS` | packed with LZMA; from version 13 |

The next byte is the version.

## Versions and variants

| Version | Date | What changed |
|---|---|---|
| 1 | 1996 | first version |
| 3 | 1998 | sound |
| 6 | 2002 | video; zlib packing |
| 13 | 2011 | LZMA packing |
| 43 | 2018 | last version listed |

Up to version 10 the number is the same as that of the Flash Player. From Wikipedia and the specification.

## What opens it

| Program | What it does |
|---|---|
| Ruffle, Gnash | plays the files; Ruffle is still being worked on |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SWF File Format Specification, version 19](https://open-flash.github.io/mirrors/swf-spec-19.pdf) by Adobe, a copy kept by the Open Flash project

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md): pictures of this kind can be stored inside
- [Flash Color Set](../f/flash-color-set.md): the palettes of the program Flash
- [Sorenson Spark](../s/sorenson-spark.md) and [On2 VP6](../v/vp6-video.md): codes of the films inside

## Technical specification

Low byte first. After the signature and the version comes the length of the unpacked file. The size of the picture, the speed and the number of frames follow. The size is measured in twentieths of a pixel. The rest is a list of tags, each with a number, a length and its data. Tags define shapes, pictures and sounds, and place them on the frames.

## Open questions and notes

- `.spl` is the ending for documents of FutureSplash Animator, the program that became Flash, according to [Wikipedia](https://en.wikipedia.org/wiki/SWF).
- TrID also has a kind it calls "Macromedia Flash SWF/Scaleform GFX Video", with the ending `.gfx`. The packed files begin with `43 46 58` (`CFX`) where a packed Flash film has `CWS`; it gives this from 6 files. No other source was opened.

## Sources

- Date: <https://en.wikipedia.org/wiki/SWF>
- <https://github.com/ruffle-rs/ruffle>
- [SWF File Format Specification, version 19](https://open-flash.github.io/mirrors/swf-spec-19.pdf)
- [TrID definitions, letter G](https://mark0.net/soft-trid-deflist-g.html)

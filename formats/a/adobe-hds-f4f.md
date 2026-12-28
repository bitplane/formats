---
id: adobe-hds-f4f
name: "Adobe HTTP Dynamic Streaming (F4M, F4F)"
also_known_as: ["HDS", "Flash Media Manifest", "F4F fragment"]
kinds: ["video", "document, catalogue or container"]
extensions: ["f4m", "f4f", "f4x", "abst"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["Adobe"]
first_released: "2010"
date_basis: "sourced: Wikipedia says that Adobe released it in June 2010"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# Adobe HTTP Dynamic Streaming (F4M, F4F)

A film cut into short pieces so that a Flash player can load it from an ordinary web server. A text file (F4M) names the qualities, a table tells which piece belongs to which time, and the pieces (F4F) hold the same tags as a [Flash Video (FLV)](../f/flash-video.md) file.

## How to recognise it

- F4M: XML with the element `manifest` and the name space `http://ns.adobe.com/f4m/1.0`
- F4F: boxes as in MP4. The letters at 4 are `afra`, `abst`, `moof` or `mdat`, in a whole segment `ftyp`
- Table: `abst` at 4

## Versions and variants

- Whole segments (`Seg1.f4f`) with an index `.f4x`, which the server cuts into pieces
- Single pieces, one file each, without an extension
- Pieces with all boxes, or only `mdat` as FFmpeg writes them
- Live or finished, and locked with Adobe Access

## What opens it

| Program | What it does |
|---|---|
| - [FFmpeg](https://ffmpeg.org/) | writes it |
| - [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Adobe Flash Video File Format Specification 10.1, [PDF at ossrs.io](https://ossrs.io/lts/en-us/assets/files/video_file_format_spec_v10_1-95842d5d9c6e7091c510b72655ea9df7.pdf), sections 2.11 and Annex C
- FFmpeg, [hdsenc.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/hdsenc.c): code of a writer
- PNGCrushCS, [Hds/SPEC.md](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Hds/SPEC.md): notes on a reader and writer

## Samples

None recorded yet.

## Original software

- Adobe Media Server and its tool f4fpackager

## Related formats

- [Flash Video (FLV)](../f/flash-video.md), the tags in the pieces
- [QuickTime movie (MOV)](../q/quicktime-movie.md), for the boxes

## Technical specification

Numbers have the high byte first. A box starts with its size (4), which counts these bytes too, and its name (4). `afra`, `abst`, `asrt` and `afrt` go on with a version (1) and flags (3). A text ends with 0.

**F4M**, as FFmpeg writes it:

| Element | Meaning |
| --- | --- |
| `id`, `streamType`, `deliveryType`, `duration` | name, `live` or `recorded`, `streaming`, length in seconds |
| `bootstrapInfo` | `url` names the file with the table, `id` its identifier. The table can also stand in the element, in base64 |
| `media` | one quality: `bitrate` in kbit/s, `url` the start of the names, `bootstrapInfoId` the table |
| `metadata` in `media` | the content of the `onMetaData` tag of the FLV, in base64 |

**Name of a piece:** the `url` of the quality, then `Seg`, the number of the segment, `-Frag` and the number of the piece, without zeros in front. Example: `highSeg1-Frag210`.

**`abst`**, after version and flags:

| Size | Meaning |
| --- | --- |
| 4 | version of the table |
| 1 | from the highest bit: profile (2 bits, 0 for access by name), live (1), update (1), 0 (4) |
| 4 | units of time in a second, mostly 1000 |
| 8 | time of the newest piece |
| 8 | distance to the SMPTE time code, in milliseconds |
| text | name of the film |
| 1 | number of servers, a text for each |
| 1 | number of qualities, a text for each |
| text | data for the lock |
| text | further data |
| 1 | number of `asrt` boxes, then the boxes |
| 1 | number of `afrt` boxes, then the boxes |

**`asrt`**, which piece is in which segment: number of qualities (1) with a text each, number of entries (4), then for each entry the first segment (4) and the number of pieces in each segment (4). An entry is good until the first segment of the next one.

**`afrt`**, which time is in which piece: units of time in a second (4), number of qualities (1) with a text each, number of entries (4), then for each entry:

| Size | Meaning |
| --- | --- |
| 4 | number of the first piece |
| 8 | its time |
| 4 | length of each piece |
| 1 | only if the length is 0: 0 end of the film, 1 gap in the numbers, 2 gap in the times, 3 both |

**A piece** has the boxes `afra`, `abst`, `moof` and `mdat`. To play it, only `mdat` is needed: it holds FLV tags one after the other, each with the 4 bytes for the size of the tag behind it. With a FLV head in front the pieces make a normal FLV file. FFmpeg puts the tags with the settings of the codecs at the start of each piece.

**`afra`** lists the places where a player can start: a byte with three switches in the highest bits (long numbers, long places, entries for other pieces), units of time (4), number of entries (4), then time (8) and place of the tag from the start of the `afra` box (4, or 8 with long places). Entries for other pieces, if there are any, follow: their number (4), then for each the time (8), segment and piece (2 each, or 4 with long numbers), the place of the `afra` box of that piece from the start of its segment, and the place of the tag from that box (4 each, or 8 with long places).

## Open questions and notes

- The F4M specification of Adobe wasn't opened for this page. The elements above come from the writer in FFmpeg.
- The layout of `.f4x` isn't described in these sources.

## Sources

- Date: [Wikipedia: Adaptive bitrate streaming](https://en.wikipedia.org/wiki/HTTP_Dynamic_Streaming), June 2010. The specification 10.1 has the date August 2010
- [Wikipedia: Adobe Media Server](https://en.wikipedia.org/wiki/Adobe_Media_Server): the server runs on Windows and Linux
- [PDF at ossrs.io](https://ossrs.io/lts/en-us/assets/files/video_file_format_spec_v10_1-95842d5d9c6e7091c510b72655ea9df7.pdf)
- [hdsenc.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/hdsenc.c)
- [Hds/SPEC.md](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Hds/SPEC.md)

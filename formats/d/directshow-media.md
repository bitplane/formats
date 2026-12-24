---
id: directshow-media
name: "DirectShow Media (DSM)"
also_known_as: ["DSM"]
kinds: ["video"]
extensions: ["dsm", "dsv", "dsa", "dss"]
mime_types: []
platforms: ["Windows"]
developers: ["Gabest"]
first_released: "2005"
date_basis: "sourced: the date of the description"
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

# DirectShow Media (DSM)

A simple container by the maker of Media Player Classic. It writes down the media types of Windows (DirectShow) as they are, so that it can hold any packing that Windows knows.

## How to recognise it

`DSMS` at the start.

## Versions and variants

Version 1.

## What opens it

| Program | What it does |
|---|---|
| [MPC-HC](https://github.com/clsid2/mpc-hc) | plays it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PNGCrushCS, [notes on DSM](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Dsm/SPEC.md): description after the maker's `dsm.txt`

## Samples

None recorded yet.

## Original software

- Media Player Classic

## Related formats

None known.

## Technical specification

Numbers have the high byte first. The file is a row of packets: `DSMS` (4), a byte, size (1 to 8 bytes), data. The upper 5 bits of the byte are the kind, the lower 3 the length of the size field minus 1.

| Kind | Meaning |
| --- | --- |
| 0 | about the file. It comes first: version (1), then pairs of a name (4 letters) and text that ends with 0 |
| 1 | about a track: number (1), the same pairs |
| 2 | media type of a track: number (1), kind (16), second kind (16), then 4 bytes: all pictures of the same size (1 bit), packed over time (1 bit), size (30 bits); kind of the format (16), format |
| 3 | chapters |
| 4 | picture or sound: number of the track (1), a byte with key picture (1 bit), sign of the time (1), length of the time field (3), length of the length field (3), then time, length, data |
| 5 | list for seeking |
| 6 | other file, for example a picture for the cover: packing (2 bits, then 6 unused), name, description, MIME type, data |

Times count in 100 nanoseconds. If the sign is set and the time has no bytes, there is no time. The kinds of 16 bytes are GUIDs in the order of Windows. The format of pictures is that of DirectShow (VIDEOINFOHEADER), with the head of a bitmap as in [Audio Video Interleave (AVI)](../a/audio-video-interleave.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: the description names the year of `dsm.txt`
- [notes on DSM](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Dsm/SPEC.md)

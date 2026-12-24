---
id: matroska
name: "Matroska and WebM"
also_known_as: ["MKV", "WebM", "EBML", "MK3D"]
kinds: ["video"]
extensions: ["mkv", "webm", "mk3d", "mka", "mks"]
mime_types: ["video/x-matroska", "video/webm"]
platforms: ["any"]
developers: ["Matroska project"]
first_released: "2002"
date_basis: "sourced: the project was announced on 6 December 2002"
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

# Matroska and WebM

A free container for video, sound and subtitles. It is built from nested elements, much like XML in binary form, and can hold nearly every packing. WebM is a smaller version by Google for the web.

## How to recognise it

The bytes 0x1A 0x45 0xDF 0xA3 at the start. The element 0x4282 near the start has the text `matroska` or `webm`.

## Versions and variants

- Matroska, versions 1 to 4
- WebM: VP8 or VP9 for pictures and Vorbis or Opus for sound, as its guidelines say. FFmpeg also writes AV1

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays, converts and writes it |
| [MKVToolNix](https://mkvtoolnix.download/) | shows, writes and cuts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RFC 8794](https://www.rfc-editor.org/rfc/rfc8794), Extensible Binary Meta Language: official description of the elements
- [RFC 9559](https://www.rfc-editor.org/rfc/rfc9559), Matroska Media Container Format: official description
- [WebM Container Guidelines](https://www.webmproject.org/docs/container/): official description of WebM

## Samples

None recorded yet.

## Original software

- mkvmerge

## Related formats

- Codes of the pictures in WebM: [VP8](../v/vp8-video.md), [VP9](../v/vp9-video.md) and [AV1](../a/av1-video.md)
- Often in Matroska: [H.264](../h/h264-video.md), [H.265](../h/h265-video.md), [MPEG-4 Visual](../m/mpeg-4-visual.md), [FFV1](../f/ffv1.md)

## Technical specification

**Element:** number (1 to 4 bytes), size (1 to 8 bytes), data. The count of 0 bits before the first 1 in the first byte, plus 1, is the length of the field. In the size this 1 is taken away, in the number it stays. A size with all other bits 1 is unknown: the element ends where one of the same or a higher level starts, or with the file. Only elements that hold others can have it. Numbers in the data have the high byte first and take as many bytes as the size tells.

| Number | Name | Meaning |
| --- | --- | --- |
| 1A45DFA3 | EBML | head: kind of document (4282), versions |
| 18538067 | Segment | everything else |
| 114D9B74 | SeekHead | places of the other main elements |
| 1549A966 | Info | time unit in nanoseconds (2AD7B1, normally 1,000,000), length (4489), title (7BA9) |
| 1654AE6B | Tracks | a TrackEntry (AE) for each track |
| 1C53BB6B | Cues | list for seeking |
| 1043A770 | Chapters | chapters |
| 1941A469 | Attachments | files, for example cover pictures and fonts |
| 1254C367 | Tags | facts about the film |
| 1F43B675 | Cluster | pictures and sound for some seconds |

**TrackEntry:** number (D7), kind (83: 1 pictures, 2 sound, 17 subtitles), name of the packing (86, for example `V_VP9`, `V_MPEG4/ISO/AVC`, `V_MS/VFW/FOURCC` with a head as in AVI), data for the packing (63A2), and for pictures an element E0 with width (B0), height (BA), size on the screen (54B0, 54BA), cut edges and colours.

**Cluster:** its time (E7), then the pictures as SimpleBlock (A3), or as Block (A1) in a BlockGroup (A0), which can also hold the length and the pictures it is made from.

**Block:** number of the track (packed as a size), time against the cluster (2, with sign), flags (1), data. Flags: 0x80 key picture (only SimpleBlock), 0x08 not to be shown, 0x06 several pictures in one block (2 sizes as in Ogg, 4 all of the same size, 6 sizes in the form of this format), 0x01 can be left out (only SimpleBlock).

Places in SeekHead and Cues count from the first byte of the data of the Segment.

## Open questions and notes

- A track can have packed data (ContentEncodings), also with single bytes taken away from the start of each picture. A reader has to put them back.

## Sources

- Date: <https://en.wikipedia.org/wiki/Matroska>
- [RFC 8794](https://www.rfc-editor.org/rfc/rfc8794)
- [RFC 9559](https://www.rfc-editor.org/rfc/rfc9559)
- [WebM Container Guidelines](https://www.webmproject.org/docs/container/)

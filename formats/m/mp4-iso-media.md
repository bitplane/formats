---
id: mp4-iso-media
name: "MP4 and the ISO base media format"
also_known_as: ["MP4", "ISOBMFF", "3GP", "3G2", "F4V", "M4V"]
kinds: ["video"]
extensions: ["mp4", "m4v", "3gp", "3g2", "f4v", "mj2"]
mime_types: ["video/mp4", "video/3gpp", "video/3gpp2"]
platforms: ["any"]
developers: ["ISO/IEC (MPEG)"]
first_released: "2001"
date_basis: "sourced: the first edition of the standard"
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

# MP4 and the ISO base media format

The film format of phones, cameras and the web. It was made from Apple's QuickTime format. The standard ISO/IEC 14496-12 sets the frame, others add rules for single uses. 3GP and 3G2 are the versions for mobile phones.

## How to recognise it

`ftyp` at offset 4. The 4 letters at 8 name the kind, for example `isom`, `mp42`, `avc1`, `3gp4`, `3g2a`, `M4V `, `f4v `.

## Versions and variants

- MP4 (ISO/IEC 14496-14)
- 3GP (3GPP TS 26.244) and 3G2 (3GPP2 C.S0050): for phones, often with H.263 pictures and AMR sound
- Fragmented files for the web: the tables are split over the file
- [HEIF](../h/heif.md) uses the same boxes for still pictures

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays, converts and writes it |
| [GPAC](https://gpac.io/) | the program MP4Box shows and writes all boxes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`mov.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mov.c): reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [QuickTime movie (MOV)](../q/quicktime-movie.md), from which it was made
- [MPEG-4 Visual](../m/mpeg-4-visual.md), [H.263](../h/h263-video.md), [H.264](../h/h264-video.md), [H.265](../h/h265-video.md) and [AV1](../a/av1-video.md), codes of the pictures

## Technical specification

The boxes and tables are those of [QuickTime movie (MOV)](../q/quicktime-movie.md), where they are described. This is different:

- The file starts with **`ftyp`**: main kind (4 letters), version (4), further kinds (4 letters each) that the file also keeps to.
- A head of a picture description in `stsd` has a resolution, one picture for a sample, a name, 24 bits and −1. Then boxes tell what is needed for the packing: `avcC` for H.264 (`avc1`), `hvcC` for H.265 (`hvc1`, `hev1`), `vvcC` for H.266, `av1C` for AV1 (`av01`), `vpcC` for VP9 (`vp09`), `esds` for MPEG-4 (`mp4v`), `d263` for H.263 (`s263`).
- H.264, H.265 and H.266 pictures aren't stored with start codes. Each piece (NAL unit) has its size in front, in 1, 2 or 4 bytes. The box for the packing tells how many, and holds the settings (SPS, PPS).

**Fragmented files:** `moov` has empty tables and a box `mvex` with a default for each track (`trex`). Then come pairs of `moof` and `mdat`. In `moof` there is a `traf` for each track with `tfhd` (number of the track, defaults), `tfdt` (time of the start) and `trun` (number of pictures, place of the data, and for each picture length, size, flags and shift of the time, as far as the flags of the box name them). `sidx` and `mfra` are lists for seeking.

## Open questions and notes

- The standards are [ISO/IEC 14496-12](https://www.iso.org/standard/83102.html) for the frame and ISO/IEC 14496-14 for MP4. They weren't opened for this page: the facts come from the sources below.

## Sources

- Date: <https://en.wikipedia.org/wiki/MP4_file_format>
- [`mov.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mov.c)

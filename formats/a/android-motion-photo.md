---
id: android-motion-photo
name: "Android Motion Photo"
also_known_as: ["MicroVideo", "Motion Photo"]
kinds: ["raster", "video"]
extensions: ["jpg", "heic", "avif"]
mime_types: ["image/jpeg", "image/heic", "image/avif"]
platforms: ["Windows"]
developers: ["Google"]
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
needs: ["date", "samples"]
---

# Android Motion Photo

A photo with a short video of the moments around it. The file is an ordinary JPEG, HEIC or AVIF picture, and the video is added at the end. A viewer that doesn't know this shows only the photo.

## How to recognise it

XMP metadata with `Camera:MotionPhoto` = 1, and an MP4 or MOV file after the end of the picture. The description asks for file names that end in `MP` before the ending, such as `.MP.jpg`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| MicroVideo 1 | the older form; XMP names `MicroVideo`, `MicroVideoVersion`, `MicroVideoOffset` and `MicroVideoPresentationTimestampUs` | description |
| Motion Photo 1.0 | names with `MotionPhoto`, and a list of all parts of the file. A reader has to ignore the older names | description |

## What opens it

| Program | What it does |
|---|---|
| live-photo-conv (Vala) | takes the video out and puts photo and video together; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Android: Motion Photo format 1.0](https://developer.android.com/media/platform/motion-photo-format): the full description by the maker.
- [live-photo-conv: `livephoto.vala`](https://github.com/wszqkzqk/live-photo-conv/blob/16ddfabbc4def70c6168f892ebfebeba203c538e/src/livephoto.vala): a reader for old and new files.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Ultra HDR / gain-map JPEG (ISO 21496-1)](../u/ultra-hdr-gain-map-jpeg.md), which uses the same list of parts; a file can be both
- [JPEG](../j/jpeg.md)

## Technical specification

**XMP, namespace `http://ns.google.com/photos/1.0/camera/`**

| Name | Meaning |
| --- | --- |
| `MotionPhoto` | 1 if the file should be treated as a motion photo |
| `MotionPhotoVersion` | 1 |
| `MotionPhotoPresentationTimestampUs` | time in the video, in microseconds, at which the photo was taken; −1 if unknown |

In the older form `MicroVideoOffset` is the distance from the start of the video to the end of the file, as live-photo-conv reads it.

**List of parts, namespace `http://ns.google.com/photos/1.0/container/`.** `Directory` is an ordered list of items. Each item has these attributes:

| Name | Meaning |
| --- | --- |
| `Mime` | kind of the part |
| `Semantic` | `Primary` (the photo, always first), `GainMap` or `MotionPhoto` (the video, always last) |
| `Length` | length in bytes; needed for all parts but the first |
| `Padding` | bytes between the photo and the next part; only for the first item |

The video starts `Length` bytes before the end of the file.

**HEIC and AVIF.** The video is inside a box of type `mpvd` at the top level of the file, which has to be the last one and must give its size. `Padding` of the photo is then 8, the size of the head of this box.

**Video.** The first track is AVC, HEVC or AV1. There can be a second video track with a higher resolution, sound as AAC with 16 bits, and a track with metadata of the type `application/motionphoto-image-meta`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Android: Motion Photo format 1.0](https://developer.android.com/media/platform/motion-photo-format)
- [live-photo-conv: `livephoto.vala`](https://github.com/wszqkzqk/live-photo-conv/blob/16ddfabbc4def70c6168f892ebfebeba203c538e/src/livephoto.vala)

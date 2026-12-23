---
id: red-r3d
name: "RED R3D"
also_known_as: []
kinds: ["camera raw"]
extensions: ["r3d"]
mime_types: []
platforms: []
developers: []
first_released: "~2007"
date_basis: "estimate, with a sourced limit of >=2005"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# RED R3D

No description yet.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| libredcode in old Blender releases (2.50 to 2.69) | partial: open decoder through OpenJPEG, written in 2008 from early files; its author gives no guarantee for later ones |
| OIIO | needs a closed SDK: the plug-in is only built when RED's R3D SDK is present |
| FFmpeg r3d demuxer | identifies only: splits the container and labels the stream JPEG 2000; the decoding request is still open as ticket 2690 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/Red_Digital_Cinema>
- Notes: none published; layout notes only in the libredcode and FFmpeg sources

## Samples

- an r3d folder exists on FFmpeg's sample server

## Original software

- R3D SDK 9.2.1, REDCINE-X PRO; Windows, macOS, Linux; viewer, free; the format owner's own
- Where: R3D SDK 9.2.1 (June 2026) is on RED's site, closed
- Exports: REDCINE-X PRO, RED's own closed program, is on its download page for Windows and Mac
- Best starting point available: only a viewer or converter
- Remark: only the cameras write it

## Related formats

- Compression: JPEG 2000 wavelet frames of raw sensor data (early files); later variants not established

## Technical specification

Not written yet.

## Open questions and notes

- video raw format from cinema cameras rather than a still-image format
- RED holds a compressed-raw video patent, US 8872933
- Other work: PNGCrushCS open issue #1553 (RED R3D (REDCODE RAW container)); PNGCrushCS open issue #1554 (REDCODE RAW)

## Sources

- Date: <https://en.wikipedia.org/wiki/Red_Digital_Cinema>
- <https://raw.githubusercontent.com/blender/blender/v2.69/extern/libredcode/NOTES>
- [oiio: `src/r3d.imageio/CMakeLists.txt` line 5](https://github.com/AcademySoftwareFoundation/OpenImageIO/blob/3aa2025971b79c644a14ff031d049bf1a44dbd5b/src/r3d.imageio/CMakeLists.txt#L5)
- <https://raw.githubusercontent.com/FFmpeg/FFmpeg/master/libavformat/r3d.c>
- <https://samples.ffmpeg.org/r3d/>
- <https://www.red.com/download/r3d-sdk>
- <https://www.red.com/downloads>
- <https://en.wikipedia.org/wiki/Red_Digital_Cinema>

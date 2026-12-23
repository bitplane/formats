---
id: red-r3d
name: "RED R3D"
also_known_as: ["REDCODE RAW"]
kinds: ["camera raw", "video"]
extensions: ["r3d"]
mime_types: []
platforms: []
developers: ["RED Digital Cinema"]
first_released: "2007"
date_basis: "sourced; the year of the first camera, the Red One"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["versions", "specification", "reverse engineering"]
---

# RED R3D

Raw video from RED's film cameras. It is a film format and not one for single pictures, but each frame is a raw photo.

## How to recognise it

The extension is `.r3d`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [REDCINE-X PRO](https://www.red.com/downloads) (Windows, Mac) | the owner's own program; reads. Not open source |
| libredcode in Blender 2.50 to 2.69 | decodes early files. It was written in 2008 by looking at files, and its author gives no guarantee for later ones |
| OpenImageIO | reads, only if built with RED's own kit (SDK), which is not open |
| FFmpeg | takes the file apart, but does not decode the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from RED.

- [libredcode: NOTES](https://raw.githubusercontent.com/blender/blender/v2.69/extern/libredcode/NOTES), Peter Schlaile, 2008
- [REDCode](https://wiki.multimedia.cx/index.php?title=REDCode), MultimediaWiki

## Samples

- [Sample R3D files](https://www.red.com/download/r3d-sdk), on RED's page for the kit
- [r3d folder](https://samples.ffmpeg.org/r3d/), on FFmpeg's sample server

## Original software

- [REDCINE-X PRO](https://www.red.com/downloads): Windows and Mac, free
- [R3D SDK](https://www.red.com/download/r3d-sdk): Windows, macOS and Linux, free, not open source

Only the cameras write the format.

## Related formats

- [JPEG 2000](../j/jpeg-2000-codestream.md): how the pictures in early files are packed
- [DNG](../d/dng.md): an open format for raw photos

## Technical specification

From MultimediaWiki. The pictures are packed with a special kind of JPEG 2000. It has four parts for the pattern of the sensor: two green, one red and one blue. The sound is not packed. The same video can also be in a QuickTime file (`REDC`). How later cameras pack the pictures is not known.

## Open questions and notes

- RED holds a patent on packed raw video, US 8872933.

## Sources

- Date: <https://en.wikipedia.org/wiki/Red_Digital_Cinema>
- <https://raw.githubusercontent.com/blender/blender/v2.69/extern/libredcode/NOTES>
- [oiio: `src/r3d.imageio/CMakeLists.txt` line 5](https://github.com/AcademySoftwareFoundation/OpenImageIO/blob/3aa2025971b79c644a14ff031d049bf1a44dbd5b/src/r3d.imageio/CMakeLists.txt#L5)
- <https://raw.githubusercontent.com/FFmpeg/FFmpeg/master/libavformat/r3d.c>
- <https://samples.ffmpeg.org/r3d/>
- <https://www.red.com/download/r3d-sdk>
- <https://www.red.com/downloads>
- <https://en.wikipedia.org/wiki/Red_Digital_Cinema>
- <https://wiki.multimedia.cx/index.php?title=REDCode>

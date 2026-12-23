---
id: jps
name: "JPS"
also_known_as: []
kinds: ["raster"]
extensions: ["jps"]
mime_types: []
platforms: []
developers: []
first_released: "<=1997"
date_basis: "sourced"
registry_ids:
  just_solve: "JPS"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["versions"]
---

# JPS

JPS is a format for stereoscopic images. A JPS file is simply a [JPEG](../j/jpeg.md) file that contains some special flags indicating that the image is to be interpreted in a nonstandard way. The physical image usually consists of two logical images side by side, though other arrangements are possible.

## How to recognise it

Files contain a JPEG APP3 segment, the first 8 bytes of which are "`_JPSJPS_`".

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a JPEG file; extra data may be ignored |
| ImageMagick | reads and writes |
| image-rs | only as a JPEG file; extra data may be ignored |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- <https://web.archive.org/web/20240626084703/https://paulbourke.net/stereographics/>
- <https://web.archive.org/web/20240626112219/https://paulbourke.net/stereographics/stereoimage/spec.pdf>

## Samples

- <http://www.andrewwoods3d.com/gallery/>

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JPS>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPS), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 429

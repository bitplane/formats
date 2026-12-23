---
id: jps
name: "JPS"
also_known_as: ["JPEG Stereo"]
kinds: ["raster"]
extensions: ["jps"]
mime_types: []
platforms: []
developers: ["VRex Inc."]
first_released: "<=1997"
date_basis: "sourced"
registry_ids:
  just_solve: "JPS"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: []
---

# JPS

JPS is a format for stereoscopic images. A JPS file is simply a [JPEG](../j/jpeg.md) file that contains some special flags indicating that the image is to be interpreted in a nonstandard way. The physical image usually consists of two logical images side by side, though other arrangements are possible.

## How to recognise it

Files contain a JPEG APP3 segment, the first 8 bytes of which are "`_JPSJPS_`".

## Versions and variants

Only one version is known. A mono kind exists for single pictures meant for one eye.

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a JPEG file; extra data may be ignored |
| image-rs | only as a JPEG file; extra data may be ignored |
| XnView | named in its format list, depth unknown |
| ImageMagick | reads and writes it as an ordinary JPEG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Stereo Pair Image File Format](https://paulbourke.net/stereoscopy/stereoimage/) by Paul Bourke, June 2000: describes the format and links to VRex's own specification, [spec.pdf](https://web.archive.org/web/20240626112219/https://paulbourke.net/stereographics/stereoimage/spec.pdf)

## Samples

- <http://www.andrewwoods3d.com/gallery/>

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md): the picture itself
- [Multi-Picture Format](../m/multi-picture-format.md): another way to keep two views in one JPEG file

## Technical specification

An ordinary JPEG with an `APP3` segment that holds:

- `_JPSJPS_`, 8 bytes
- a 16-bit length
- a 32-bit descriptor
- optionally, a 16-bit length and a text comment

The descriptor, as VRex defined it:

| Part | Meaning |
|---|---|
| first byte | 0 one picture, 1 stereo pair |
| layout | stereo: 1 interleaved, 2 side by side, 3 over and under, 4 anaglyph. One picture: 0 both eyes, 1 left, 2 right |
| flags | half height, half width, and whether the left picture comes first |
| last byte | number of pixels between the two pictures |

The default is side by side at full height with the right picture first.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JPS>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPS), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 429
- <https://paulbourke.net/stereoscopy/stereoimage/>

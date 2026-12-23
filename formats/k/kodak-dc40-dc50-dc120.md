---
id: kodak-dc40-dc50-dc120
name: "Kodak DC40/DC50/DC120 (KDC)"
also_known_as: ["KDC"]
kinds: ["camera raw"]
extensions: ["kdc"]
mime_types: []
platforms: []
developers: ["Kodak"]
first_released: "1995"
date_basis: "sourced; year of the DC40"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kodakKDC"]
opened_by: "library"
status: researched
needs: ["specification"]
---

# Kodak DC40/DC50/DC120 (KDC)

KDC is the raw picture file of Kodak's early DC40, DC50 and DC120 cameras. The same extension was used again, for a different file, by Kodak's later EasyShare cameras.

## How to recognise it

- DC40, DC50, DC120: big-endian TIFF header, `4D 4D 00 2A`, with the text `Eastman Kodak Company` and `Kodak D...` inside.
- EasyShare: little-endian TIFF header, `49 49 2A 00`. The ArchiveTeam wiki suggests looking for TIFF tag 64772 in the sub-directory.

Names other tools give it: `Kodak Digital Camera RAW image (DC serie)`, `Kodak Digital Camera RAW image (EasyShare serie)`, `image/x-kodak-kdc`, `Kodak DC120 Digital Camera :kdc:`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| DC40 | 1995 | 768 × 512, compressed | [camera-wiki.org](https://camera-wiki.org/wiki/Kodak_DC40), [LibRaw](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/identify.cpp) |
| DC50 | not found | Same packing, data starts later in the file | [LibRaw](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/identify.cpp) |
| DC120 | 1997 | 848 × 976 pixels that are not square; uncompressed or JPEG | [Wikipedia](https://en.wikipedia.org/wiki/Kodak_DC_Series), [LibRaw](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/identify.cpp) |
| EasyShare P and Z series | not found | A different, TIFF-based file | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Kodak) |

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| [LibRaw](https://www.libraw.org/) and programs built on it (ImageMagick, darktable) | decodes the raw picture of the DC40, DC50, DC120 and EasyShare cameras |
| [kdc2tiff](https://kdc2tiff.sourceforge.net/) (free software for Linux) | DC120 only; makes TIFF or JPEG, correcting for the pixel shape but not the colour |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No Kodak document was found. [LibRaw's source](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/identify.cpp) shows the layout.

## Samples

- [dexvert samples: kodakKDC](https://sembiance.com/fileFormatSamples/image/kodakKDC/)

## Original software

None recorded yet.

## Related formats

- [Kodak DC25 (K25)](../k/kodak-dc25.md): another camera of the series
- [Kodak DCR](../k/kodak-dcr.md): the raw file of Kodak's professional cameras
- [TIFF](../t/tiff.md): the header

## Technical specification

From LibRaw:

- DC40: data at offset 1,152. DC50: at 19,712. Both use a packing LibRaw calls RADC, which isn't described in words anywhere we found.
- DC120: 8-bit pixels, each row rotated by an amount that depends on the row number; or JPEG data when the TIFF compression number is 7.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9
- The launch year of the DC50 was not found.

## Sources

- [dexvert: `src/format/image/kodakKDC.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/kodakKDC.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 240
- Date: <https://camera-wiki.org/wiki/Kodak_DC40>
- <https://en.wikipedia.org/wiki/Kodak_DC_Series>
- [LibRaw: `identify.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/identify.cpp)
- [ArchiveTeam wiki: Kodak](https://fileformats.archiveteam.org/wiki/Kodak)
- <https://kdc2tiff.sourceforge.net/>

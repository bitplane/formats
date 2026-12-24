---
id: kodak-dcr
name: "Kodak DCR"
also_known_as: ["Digital Camera Raw"]
kinds: ["camera raw"]
extensions: ["dcr"]
mime_types: []
platforms: []
developers: ["Kodak"]
first_released: "1991"
date_basis: "sourced; the first DCS camera. Whether its files already had today's layout is not known"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kodakDCR"]
opened_by: "library"
status: researched
needs: ["specification"]
---

# Kodak DCR

DCR is the raw picture file of Kodak's DCS professional digital cameras, which were built on Nikon and Canon bodies from 1991 on. Wikipedia calls it the first raw picture format.

## How to recognise it

A big-endian TIFF header (`4D 4D 00 2A`). The ArchiveTeam wiki suggests looking for compression number 65000 in a directory or sub-directory.

Names other tools give it: `Kodak Digital Camera RAW image`.

## Versions and variants

No list of format versions was found. Cameras that made it:

| Version | Date | What changed | Source |
|---|---|---|---|
| DCS 100 | May 1991 | First camera of the line | [Wikipedia](https://en.wikipedia.org/wiki/Kodak_DCS) |
| DCS 200 | 1992 | First with a Bayer colour filter; LibRaw reads its headerless files by their size, 1,652,736 bytes | [Wikipedia](https://en.wikipedia.org/wiki/Kodak_DCS), [LibRaw](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/identify.cpp) |
| DCS 700 series | 2001 | Last of the first range | [Wikipedia](https://en.wikipedia.org/wiki/Kodak_DCS) |

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| [LibRaw](https://www.libraw.org/) and programs built on it (ImageMagick, darktable) | decodes the raw picture |
| NikonWeb Kodak DCS File Converter (Windows) | named by the ArchiveTeam wiki; not checked |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No Kodak document was found. [LibRaw's Kodak code](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/kodak.cpp) shows the private tags.

## Samples

- [dexvert samples: kodakDCR](https://sembiance.com/fileFormatSamples/image/kodakDCR/)

## Original software

None recorded yet.

## Related formats

- [Kodak DC40/DC50/DC120 (KDC)](../k/kodak-dc40-dc50-dc120.md): Kodak's consumer cameras
- [TIFF](../t/tiff.md): the file structure
- [Kodak DCS 200 (KC2)](../k/kodak-dcs-200-kc2.md): the raw file of an earlier DCS camera, without a TIFF structure

## Technical specification

A TIFF. The first directory points to sub-directories, one of which holds the full-size picture with Kodak's own compression, number 65000. White balance and other camera settings are in private tags.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9
- Whether the DCS 100 already wrote this layout was not found.

## Sources

- [dexvert: `src/format/image/kodakDCR.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/kodakDCR.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 243
- Date: <https://en.wikipedia.org/wiki/Kodak_DCS>
- [LibRaw: `kodak.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/kodak.cpp)
- [ArchiveTeam wiki: Kodak](https://fileformats.archiveteam.org/wiki/Kodak)

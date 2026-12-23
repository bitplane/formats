---
id: kodak-dc25
name: "Kodak DC25 (K25)"
also_known_as: []
kinds: ["camera raw"]
extensions: ["k25"]
mime_types: []
platforms: []
developers: ["Kodak"]
first_released: "1996"
date_basis: "sourced limit: the year of the camera"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kodakK25"]
opened_by: "library"
status: researched
needs: []
---

# Kodak DC25 (K25)

The picture file of the Kodak DC25, a small digital camera from 1996. The camera has a 493 × 373 pixel sensor and saves the sensor's raw values.

## How to recognise it

A big-endian TIFF header (`4D 4D 00 2A`). The text `DC0000` is at offset 356, followed by `Eastman Kodak Company`, `KODAK DC25 DIGITAL CAMERA`.

Names other tools give it: `Kodak DC25 Digital Camera image`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| High resolution | 1996 | 140,352 bytes | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Kodak) |
| Standard resolution | 1996 | 77,888 bytes | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Kodak) |

The Kodak DC20 has the same sensor. LibRaw also reads its files, which have no header and are 124,928 or 62,464 bytes long.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| [LibRaw](https://www.libraw.org/) and programs built on it | decodes the raw picture, both sizes |
| ImageMagick, abydosconvert | through a raw library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No Kodak document was found. [LibRaw's source](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/identify.cpp) shows the layout.

## Samples

- [dexvert samples: kodakK25](https://sembiance.com/fileFormatSamples/image/kodakK25/)

## Original software

None recorded yet.

## Related formats

- [Kodak DC40/DC50/DC120](../k/kodak-dc40-dc50-dc120.md): other cameras in the same series, with other packing
- [TIFF](../t/tiff.md): the header

## Technical specification

From LibRaw: pixels start at offset 15,424, 8 bits each, uncompressed. Rows are 512 pixels wide in high resolution and 256 in standard; 501 or 249 of them are picture. There are 242 picture rows, and pixels are not square, so the picture has to be stretched. The sensor uses a four-colour filter instead of red, green and blue.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9
- No Kodak document, and no reader made for this camera alone, was found.

## Sources

- [dexvert: `src/format/image/kodakK25.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/kodakK25.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 241
- Date: [camera-wiki.org](https://camera-wiki.org/wiki/Kodak_DC25), [Digitalkameramuseum](https://www.digitalkameramuseum.de/en/cameras/item/kodak-dc25)
- [LibRaw: `identify.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/identify.cpp)
- [ArchiveTeam wiki: Kodak](https://fileformats.archiveteam.org/wiki/Kodak)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)

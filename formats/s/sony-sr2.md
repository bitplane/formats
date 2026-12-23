---
id: sony-sr2
name: "Sony SR2"
also_known_as: []
kinds: ["camera raw"]
extensions: ["sr2"]
mime_types: []
platforms: []
developers: ["Sony"]
first_released: "2005"
date_basis: "sourced limit: the year of the camera"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# Sony SR2

The raw picture format of the Sony DSC-R1, a camera from 2005. The name probably means version 2 of [SRF](../s/sony-srf.md).

## How to recognise it

A TIFF file with the low byte first (`49 49 2A 00`). The extension and the camera name inside tell it apart.

## Versions and variants

Only the DSC-R1 is known to write it.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads through LibRaw; no writing |
| LibRaw | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Description of Sony RAW file formats](https://github.com/lclevy/sony_raw): structure of a file from the DSC-R1

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Sony SRF](../s/sony-srf.md): the format before it
- [Sony ARW](../s/sony-arw.md): the format after it
- [TIFF](../t/tiff.md): the container

## Technical specification

A TIFF file. The raw picture has 12 bits for each pixel and is not compressed.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Date: <https://en.wikipedia.org/wiki/Sony_Cyber-shot_DSC-R1>
- [libraw](https://github.com/LibRaw/LibRaw)
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
- <https://github.com/lclevy/sony_raw>
- <https://libopenraw.freedesktop.org/formats/sr2/>

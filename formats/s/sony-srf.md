---
id: sony-srf
name: "Sony SRF"
also_known_as: []
kinds: ["camera raw"]
extensions: ["srf"]
mime_types: ["image/x-sony-srf"]
platforms: []
developers: ["Sony"]
first_released: "2003"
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

# Sony SRF

The first raw picture format of Sony's Cyber-shot cameras. It came with the DSC-F828, which was announced in August 2003 and sold from January 2004. SRF probably stands for Sony Raw File.

## How to recognise it

A TIFF file with the low byte first (`49 49 2A 00`). The extension and the camera name inside tell it apart.

## Versions and variants

The DSC-F828 and the DSC-V3 (December 2004) write it.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads through LibRaw; no writing |
| LibRaw | reads; no writing |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Description of Sony RAW file formats](https://github.com/lclevy/sony_raw): structure of a file from the DSC-F828
- [Library of Congress: camera raw formats](https://www.loc.gov/preservation/digital/formats/fdd/fdd000241.shtml)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Sony SR2](../s/sony-sr2.md): the format after it
- [TIFF](../t/tiff.md): the container

## Technical specification

A TIFF file. The raw picture has 12 bits for each pixel and is not compressed. Sony's own notes in the file are in several parts. Two of these are encrypted.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Date: <https://en.wikipedia.org/wiki/Sony_Cyber-shot_DSC-F828>
- [libraw](https://github.com/LibRaw/LibRaw)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 417
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
- <https://github.com/lclevy/sony_raw>
- <https://www.loc.gov/preservation/digital/formats/fdd/fdd000241.shtml>

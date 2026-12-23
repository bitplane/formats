---
id: canon-cr3
name: "Canon CR3"
also_known_as: ["CR3", "Canon Raw v3"]
kinds: ["camera raw"]
extensions: ["cr3"]
mime_types: []
platforms: []
developers: ["Canon"]
first_released: "2018"
date_basis: "sourced limit: the year of the camera"
registry_ids:
  just_solve: ""
  pronom: ["fmt/1595"]
  wikidata: []
  loc: []
  dexvert: ["canonCR3"]
opened_by: "library"
status: researched
needs: ["samples"]
---

# Canon CR3

The unprocessed picture from the sensor of newer Canon cameras. It first came with the EOS M50 in 2018, and replaced [CR2](../c/canon-raw-2.md). The files also hold smaller JPEG pictures, and can hold series of pictures.

## How to recognise it

The file has `ftypcrx ` at offset 4. The extension is `.cr3`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| raw | 2018 | No loss | [canon_cr3](https://github.com/lclevy/canon_cr3) |
| craw | 2018 | "Compact raw", with loss | as above |
| CRM | not found | Films from cinema cameras, `.crm`, with the same packing | as above |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| LibRaw | decodes the picture |
| darktable_cli | separate converter |
| GIMP | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Describing the Canon Raw v3 (CR3) file format](https://github.com/lclevy/canon_cr3) by Laurent Clévy, a detailed study
- [LibRaw: `crx.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/decoders/crx.cpp), a reader of the packed data
- [PRONOM: fmt/1595](https://pronom.nationalarchives.gov.uk/fmt/1595)

## Samples

- [dexvert samples: canonCR3](https://sembiance.com/fileFormatSamples/image/canonCR3/)

## Original software

- The cameras write the format. Canon's own programs were not looked at for this page.

## Related formats

- [Canon RAW 2](../c/canon-raw-2.md): the format before it
- [CRW](../c/ciff-crw.md): the format before that

## Technical specification

From Clévy's study. The file uses the ISO base media format, the same boxes as MP4 films, with some of Canon's own. The `moov` box describes the tracks: a full JPEG picture, a small raw picture, the large raw picture and data about the shot. Extra pictures taken with the second half of each pixel may form a fifth track. The camera settings are stored as small TIFF files inside. The data itself is in `mdat`. Its packing is called `crx`: without loss it is like JPEG-LS, and with loss it adds the wavelets of JPEG 2000.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Date: <https://en.wikipedia.org/wiki/Canon_EOS_M50>
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/canonCR3.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/canonCR3.js)
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
- [canon_cr3](https://github.com/lclevy/canon_cr3)
- [fmt/1595](https://pronom.nationalarchives.gov.uk/fmt/1595)

---
id: hamamatsu-hipic
name: "Hamamatsu HiPic image (ITEX)"
also_known_as: ["HiPic", "ITEX", "IMG"]
kinds: ["scientific or geospatial"]
extensions: ["img", "tif"]
mime_types: []
platforms: ["Windows"]
developers: ["Hamamatsu"]
first_released: "<=2007"
date_basis: "sourced limit: the date in the reader for this format in the source code of d*TREK"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Hamamatsu HiPic image (ITEX)

Pictures from two programs of Hamamatsu for scientific cameras, HiPic and HPD-TA, among them pictures of streak cameras.

## How to recognise it

The file starts with `IM`. The pixels are found at 64 plus the number at offset 2.

## Versions and variants

The type at offset 12 gives 8-bit, 16-bit or 32-bit pixels, or a compressed form.

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/hamamatsu/_api.py) | reads 8, 16 and 32 bits |
| [FabIO](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/HiPiCimage.py) | reads 16 bits |
| [d*TREK](https://github.com/RigakuOxfordDiffraction/d-star-trek/blob/733c2433ba815203747b8cfea10b148cdf769b49/DTTREK/hipic.cpp) | reads 16 bits |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/hamamatsu/_api.py), the reader of RosettaSciIO
- [hipic.cpp](https://github.com/RigakuOxfordDiffraction/d-star-trek/blob/733c2433ba815203747b8cfea10b148cdf769b49/DTTREK/hipic.cpp), the reader of d*TREK
- [HiPiCimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/HiPiCimage.py), FabIO's reader

## Samples

None recorded yet.

## Original software

No copy of HiPic or HPD-TA was found; the titles of archive.org were searched for "Hamamatsu" together with "HiPic" and other names. The [data sheet of HPD-TA](https://www.hamamatsu.com/resources/pdf/sys/SHSS0020E_HPD_TA.pdf) says that it runs on Windows, and that IMG is its usual format.

- [TOKUSTREAK](https://www.hamamatsu.com/eu/en/support/service-and-support/software/tokustreak.html): Hamamatsu's newer program for streak cameras; its page leads to a form for the download. Whether it reads these files is not said there

## Related formats

- [Imaging Technology IMG](../i/imaging-technology-img.md): files of the library ITEX, which has the same name, a comment and a packed form too. A manual of Hamamatsu calls its own files ITEX as well, so they are probably related

## Technical specification

From the readers above. All numbers are little-endian.

| Offset | Size | Contents |
|---|---|---|
| 0 | 2 | `IM` |
| 2 | 2 | length of the comment |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 2 | left edge on the sensor |
| 10 | 2 | top edge on the sensor |
| 12 | 2 | type: 0 = 8 bits, 1 = compressed, 2 = 16 bits, 3 = 32 bits |
| 14 | 4 | number of pictures |
| 18 | 2 | number of further channels |
| 20 | 2 | number of this channel |
| 22 | 8 | time stamp, 64-bit float |
| 30 | 4 | marker |
| 34 | 30 | more information |
| 64 | | comment, then the pixels |

The comment is text with sections, `[Section],key=value,...`. A scale that is not even is stored after the pixels; the comment then gives its place and length as `#place,length`.

## Open questions and notes

- FabIO's list of formats gives the ending `.tif`. The file is not a [TIFF](../t/tiff.md).
- How the compressed form works is not known.

## Sources

- Date: [hipic.cpp](https://github.com/RigakuOxfordDiffraction/d-star-trek/blob/733c2433ba815203747b8cfea10b148cdf769b49/DTTREK/hipic.cpp)
- [_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/hamamatsu/_api.py)
- [HiPiCimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/HiPiCimage.py)
- [Data sheet of HPD-TA](https://www.hamamatsu.com/resources/pdf/sys/SHSS0020E_HPD_TA.pdf)
- [Manual of HPD-TA 6.3 and 6.4 and HiPic](https://archive.org/details/manualzilla-id-5653838), on controlling the programs from other programs under Windows 95 to 2000; it calls the usual form of the files ITEX

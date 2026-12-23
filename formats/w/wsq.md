---
id: wsq
name: "WSQ"
also_known_as: ["Wavelet Scalar Quantization", "FBI Fingerprint Format"]
kinds: ["raster"]
extensions: ["wsq"]
mime_types: []
platforms: []
developers: ["FBI", "Los Alamos National Laboratory", "NIST"]
first_released: "~1993"
date_basis: "estimate, with a sourced limit of <=1997"
registry_ids:
  just_solve: "WSQ"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# WSQ

Grey pictures of fingerprints for the FBI. They are packed with loss by wavelets, because [JPEG](../j/jpeg.md) damaged the fine lines when it packed as strongly.

## How to recognise it

Files start with `FF A0` and end with `FF A1`. TrID looks for `FF A0 FF A8 00`, which means that a comment comes first.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 2 | not found | Had some printing mistakes | [Encyclopedia of Graphics File Formats (archived)](https://web.archive.org/web/20130528173051/http://oreilly.com/www/centers/gff/formats/fbi/index.htm) |
| 3 | 19 December 1997 | Mistakes corrected | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WSQ) |
| 3.1 | 4 October 2010 | not found | as above |

## What opens it

| Program | What it does |
|---|---|
| NIST NBIS (C, public) | the reference programs; pack and unpack |
| [wsq](https://pypi.org/project/wsq/) (Pillow plugin) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [WSQ Specification v3](https://web.archive.org/web/20130617210313/https://www.fbibiospecs.org/docs/WSQ_Gray-scale_Specification_Version_3.pdf) (1997-12-19)
- [WSQ Specification v3.1](https://web.archive.org/web/20130617210704/https://www.fbibiospecs.org/docs/WSQ_Gray-scale_Specification_Version_3_1_Final.pdf) (2010-10-04)

### More links

- [FBI Fingerprint Format](https://web.archive.org/web/20130528173051/http://oreilly.com/www/centers/gff/formats/fbi/index.htm) (from archive.org)
- [Wikipedia article](https://en.wikipedia.org/wiki/Wavelet_Scalar_Quantization)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md): same way to divide the file, but other packing; programs for one cannot read the other
- [JPEG 2000](../j/jp2.md): used by the FBI for sharper scans, by Wikipedia, which gives no source

## Technical specification

From the Encyclopedia of Graphics File Formats, which describes version 2.

- The file is built like a JPEG file, from parts that start with `FF` and a code: start (`A0`), end (`A1`), frame (`A2`), block (`A3`), wavelet table (`A4`), quantisation table (`A5`), Huffman table (`A6`), restart (`A7`) and comment (`A8`).
- The picture has 8 bits per pixel and is scanned at 500 to 520 dots per inch.
- It is split into bands by wavelets. The values are made coarser, and the result is packed with Huffman codes.

## Open questions and notes

- The specifications are linked as archived copies, because the old address, fbibiospecs.org, now belongs to someone else and shows advertising. They were not read for this page.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/WSQ>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WSQ), CC0
- <https://www.nist.gov/services-resources/software/nist-biometric-image-software-nbis>
- [Encyclopedia of Graphics File Formats: FBI WSQ (archived)](https://web.archive.org/web/20130528173051/http://oreilly.com/www/centers/gff/formats/fbi/index.htm)
- [Wikipedia: Wavelet scalar quantization](https://en.wikipedia.org/wiki/Wavelet_scalar_quantization)

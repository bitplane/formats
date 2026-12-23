---
id: wsq
name: "WSQ"
also_known_as: []
kinds: ["raster"]
extensions: ["wsq"]
mime_types: []
platforms: []
developers: []
first_released: "~1993"
date_basis: "estimate, with a sourced limit of <=1997"
registry_ids:
  just_solve: "WSQ"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["date", "versions", "samples"]
---

# WSQ

WSQ (Wavelet Scalar Quantization), also known as FBI Fingerprint Format, is a raster image file format used for storing images of [fingerprints](https://fileformats.archiveteam.org/wiki/fingerprints). It uses lossy [wavelet compression](https://fileformats.archiveteam.org/wiki/wavelet_compression), and supports only grayscale images.

## How to recognise it

Files begin with bytes `FF A0`, and end with `FF A1`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads and writes |
| NIST NBIS (dwsq) | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [WSQ Specification v3](https://www.fbibiospecs.org/docs/WSQ_Gray-scale_Specification_Version_3.pdf) (1997-12-19)
- [WSQ Specification v3.1](https://www.fbibiospecs.org/docs/WSQ_Gray-scale_Specification_Version_3_1_Final.pdf) (2010-10-04)

### More links

- [FBI Fingerprint Format](https://web.archive.org/web/20130528173051/<http://oreilly.com/www/centers/gff/formats/fbi/index.htm)> (from archive.org)
- [Wikipedia article](https://en.wikipedia.org/wiki/Wavelet_Scalar_Quantization)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

WSQ is similar to [JPEG](https://fileformats.archiveteam.org/wiki/JPEG) format, though it is not compatible with it.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/WSQ>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WSQ), CC0
- <https://www.nist.gov/services-resources/software/nist-biometric-image-software-nbis>

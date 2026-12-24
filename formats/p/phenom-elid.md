---
id: phenom-elid
name: "Phenom ELID"
also_known_as: ["Element Identification project"]
kinds: ["scientific or geospatial"]
extensions: ["elid"]
mime_types: []
platforms: []
developers: ["Thermo Fisher Scientific"]
first_released: "<=2020"
date_basis: "sourced limit: the release notes of HyperSpy, version 1.6.0, which added a reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Phenom ELID

Project of the Element Identification program for the Phenom desktop electron microscopes. It holds the pictures of the microscope and the X-ray spectra that were taken on them.

## How to recognise it

A bzip2 file (`BZh`, then `1AY&SY`). Unpacked it starts with `EID2`.

## Versions and variants

Versions of the program before 3.8.0 packed with gzip. RosettaSciIO doesn't read these and advises to save them again. Of the present form the versions 0 to 4 are known.

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/phenom.rst) | reads pictures, spectra and maps |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [phenom.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/phenom.rst), the notes of RosettaSciIO

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From RosettaSciIO's source. No second reader was found. After unpacking, all numbers are little-endian. The items follow each other without an index, so a program has to read them all.

| Item | Layout |
|---|---|
| start | `EID2`, then the version (4 bytes) |
| text | length (4 bytes), then UTF-8 |
| picture | length (4 bytes), then a whole [TIFF](../t/tiff.md) file with the settings of the microscope as XML in a tag |
| spectrum | energy of the first channel and width of a channel (64-bit floats), number of channels (4 bytes), then the counts |
| map | width, height and number of channels (4 bytes each), energy of the first channel and width of a channel (64-bit floats), settings of the detector, then the counts, row after row |

A count takes as many bytes as it needs: 7 bits in each, the lowest first, and the highest bit is set when more follow. Around a picture come the analyses made on it: spots, lines, areas and maps, each with its place on the picture.

## Open questions and notes

None recorded yet.

## Sources

- Date: [release notes of HyperSpy](https://hyperspy.org/hyperspy-doc/current/changes.html)
- Layout: [_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/phenom/_api.py), the reader
- [phenom.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/phenom.rst)

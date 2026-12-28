---
id: bufr
name: "BUFR"
also_known_as: ["Binary Universal Form for the Representation of meteorological data"]
kinds: ["scientific or geospatial"]
extensions: ["bufr"]
mime_types: []
platforms: []
developers: ["World Meteorological Organization"]
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# BUFR

Weather observations as numbers, from stations, balloons and satellites. It is a container for measurements, not a picture format, though satellite data in it can be drawn as a picture.

## How to recognise it

A message starts with the letters `BUFR`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Edition 3 | not found | Still used | [Wikipedia](https://en.wikipedia.org/wiki/BUFR) |
| Edition 4 | not found | The latest | as above |

## What opens it

| Program | What it does |
|---|---|
| Pillow | identifies only |
| ecCodes (ECMWF, open source) | separate converter: decodes the messages to values; drawing them is up to the user |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: BUFR](https://en.wikipedia.org/wiki/BUFR)
- [Pillow: `BufrStubImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/BufrStubImagePlugin.py), which only recognises the file
- [BUFR.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FBUFR%2FBUFR.TXT): a guide by W. Thorpe, Fleet Numerical Oceanography Center, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [GRIB](../g/grib.md): the WMO's format for values on a grid

## Technical specification

From Wikipedia. A message has six parts, 0 to 5. Part 3 lists what the message contains, as 16-bit codes whose meaning is in tables published by the WMO. Part 4 holds the values as a string of bits in that order. Part 2 is optional.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/BUFR>
- [pillow: `src/PIL/BufrStubImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/BufrStubImagePlugin.py)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996

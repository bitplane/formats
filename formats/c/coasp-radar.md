---
id: coasp-radar
name: "COASP radar data"
also_known_as: ["DRDC COASP SAR Processor raster"]
kinds: ["scientific or geospatial"]
extensions: ["hdr", "rc"]
mime_types: []
platforms: []
developers: ["Defence Research and Development Canada"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "documentation", "versions"]
---

# COASP radar data

Radar data from a program of the Canadian defence research agency. Each file is one of up to four pictures of the same scene, and every cell is a complex number. The person who wrote GDAL's reader had no description and only two scenes; what is known comes from talks with scientists at the agency.

## How to recognise it

The header is a text file that begins with `time_first_datarec`. The data files end in `.rc` and have `hh`, `hv`, `vh` or `vv` in their names.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL coasp_dataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/coasp/coasp_dataset.cpp): reader, with a remark on how little is known

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Convair PolGASP radar data](../c/convair-polgasp.md): another Canadian radar format

## Technical specification

The header has one word and its values on each line, separated by spaces.

| Word | Meaning |
|---|---|
| `number_lines` | rows |
| `number_samples` | columns |
| `georef_grid` | ties a place in the picture to a latitude and longitude; there are many such lines |

There is one data file for each direction of the waves. GDAL finds them by changing the name of the header file.

A data file has no header. Its cells follow row by row, each with two 4-byte floats, high byte first: the real part and the imaginary part.

## Open questions and notes

- GDAL reads the `georef_grid` lines but does not hand them on.
- One search of public code found only copies of GDAL's reader.

## Sources

- Date: no source
- [GDAL coasp_dataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/coasp/coasp_dataset.cpp)

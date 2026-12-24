---
id: convair-polgasp
name: "Convair PolGASP radar data"
also_known_as: ["CV-580 PolGASP", "CPG"]
kinds: ["scientific or geospatial"]
extensions: ["img", "hdr"]
mime_types: []
platforms: []
developers: ["Canada Centre for Remote Sensing"]
first_released: "<=2004"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "documentation"]
---

# Convair PolGASP radar data

Radar data from the Convair 580 aircraft of the Canada Centre for Remote Sensing. The radar sent and received waves in two directions, so a scene has four pictures. Each cell is a complex number. A second form packs all four into ten bytes per cell; it follows the layout of the American SIR-C radar.

## How to recognise it

The files are known by their names. A scene has the files `…hhpolgasp.img`, `…hvpolgasp.img`, `…vhpolgasp.img` and `…vvpolgasp.img`, each with a `.hdr` file. GDAL also takes names with `sso` in place of `polgasp`. The packed form is one pair, `…SIRC.img` and `…SIRC.hdr`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| Single look | four files with complex floats | GDAL source |
| `SIRC` | one file with ten bytes per cell | GDAL source |
| Stokes, `.img` and `.img_def` | sixteen floats per cell; the reader for it is switched off | GDAL source |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads the first two |
| CATALYST Professional | reads the first two (a commercial program) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL cpgdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/cpgdataset.cpp): names, header words and pixel layouts
- [CATALYST manual, CV-580](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/SPW_reuse/CV-580.html): the names of all files and what the program returns; it names the maker's own paper, "CV-580 PolGASP Format Definition" by Wind and Murnaghan, 2004, number CCRS-TN-2002-025

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [COASP radar data](../c/coasp-radar.md): another Canadian radar format
- [AIRSAR polarimetric](../a/airsar-polarimetric.md): the packed radar data of NASA's aircraft

## Technical specification

The `.hdr` files are text. Each line has a word and its value; `#` starts a comment. GDAL uses these:

| Word | Meaning |
|---|---|
| `number_lines`, `number_samples` | rows and columns |
| `header_offset` | must be 0 |
| `number_channels` | 1, or 10 in the packed form |
| `datatype` | 1 |
| `number_format` | `float32`, or `int8` in the packed form |
| `sample_size`, `sample_size_az` | size of a cell across and along the flight |
| `altitude`, `near_srd` | height of the aircraft, nearest distance |
| `transposed` | whether rows and columns are exchanged |
| `reference` | lines with the map projection, zone and the upper left corner |

**Single look.** Each `.img` file holds its cells row by row without a header. A cell is two 4-byte floats, high byte first: the real part and the imaginary part.

**Packed form.** Each cell has ten signed bytes, b1 to b10. The first two give a scale for the whole cell:

scale = √((b2 ÷ 254 + 1.5) × 2^b1) ÷ 127

| Bytes | Value |
|---|---|
| b3, b4 | HH, real and imaginary |
| b5, b6 | HV |
| b7, b8 | VH |
| b9, b10 | VV |

Each of the eight numbers is multiplied by the scale.

## Open questions and notes

- The maker's paper was not opened for this page.
- CATALYST calls the packed form a multi-look product with nine rasters made from three directions, HH, HV and VV. GDAL returns four complex pictures.
- One search of public code found only copies of GDAL's reader.

## Sources

- [GDAL cpgdataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/cpgdataset.cpp)
- [CATALYST manual, CV-580](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/SPW_reuse/CV-580.html)

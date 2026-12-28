---
id: cellworx-htd
name: "CellWorX HTD plate file"
also_known_as: ["HTD", "PNL"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["htd", "pnl"]
mime_types: []
platforms: ["Windows"]
developers: ["Applied Precision"]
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
needs: ["date", "documentation", "original software"]
---

# CellWorX HTD plate file

The table of contents of a plate scanned with Applied Precision's cellWoRx, a microscope that photographs plastic plates with rows of small wells. The `.htd` file is text and says which wells were photographed and how; the pictures are in files of their own, one `.pnl` per well.

## How to recognise it

The `.htd` file is lines of a name in quotation marks, a comma and a value, among them `"XWells"` and `"YWells"`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | reads the plate file and the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats, `CellWorxReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/CellWorxReader.java): the lines, the names of the picture files and their reader
- [Bio-Formats, Applied Precision CellWorX](https://bio-formats.readthedocs.io/en/latest/formats/applied-precision-cellworx.html): endings and maker, and a link to public sample data

## Samples

The Bio-Formats page above links public sample recordings.

## Original software

Not found. The microscope's name was looked for in the titles and the full text of archive.org, which has only papers and a book that name it. The web archive's index has no copy of it from appliedprecision.com.

## Related formats

None known.

## Technical specification

**`.htd` file**: one setting per line, `"Name", value`. Switches are `TRUE` or `FALSE`.

| Name | Value |
|---|---|
| `XWells`, `YWells` | columns and rows of the plate |
| `WellsSelection1`, `WellsSelection2` … | one line per row of the plate: a switch for each column, whether the well was photographed |
| `XSites`, `YSites` | columns and rows of places inside a well |
| `Sites` | `FALSE`: only one place per well |
| `SiteSelection1` … | one line per row of places: a switch for each column |
| `TimePoints` | number of times |
| `ZSteps` | number of heights |
| `Waves` | whether several wavelengths were used |
| `NWavelengths` | their number |
| `WaveName1` … | their names, in quotation marks |

**Pictures**: for every chosen well a file named after the plate and the well, such as `PLATEA01.pnl`, with a text log `PLATEA01_scan.log`. The `.pnl` files are in the DeltaVision format; Bio-Formats passes them to its reader for that without any change.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats, `CellWorxReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/CellWorxReader.java)
- [Bio-Formats, Applied Precision CellWorX](https://bio-formats.readthedocs.io/en/latest/formats/applied-precision-cellworx.html)

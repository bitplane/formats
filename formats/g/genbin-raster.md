---
id: genbin-raster
name: "Generic binary with HDR (GenBin)"
also_known_as: ["Generic Binary", ".hdr Labelled"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["hdr", "bil"]
mime_types: []
platforms: []
developers: []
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

# Generic binary with HDR (GenBin)

A picture without a header, with a text file beside it that gives its size and position. GDAL's authors met files like this but do not know which program made them. The text file has the extension `.hdr`, as many others do, but its words are different.

## How to recognise it

The text file has lines with `BANDS:`, `ROWS:` and `COLS:`, each with a colon after the word.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL genbindataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/genbindataset.cpp): all words it uses
- [GDAL manual, Generic Binary](https://gdal.org/en/stable/drivers/raster/genbin.html): an example of the text file

## Samples

- Test files of GDAL: [tm4628_96.bil](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/gdrivers/data/genbin/tm4628_96.bil) (16,864 bytes), [tm4628_96.hdr](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/gdrivers/data/genbin/tm4628_96.hdr) (1,457 bytes)

## Original software

The program that made these files is not known, and nothing more was searched: its name would be needed first.

## Related formats

- [ENVI labelled raster](../e/envi-labelled-raster.md): another raw picture with a text file ending in `.hdr`

## Technical specification

The text file has the same name as the pixel file, with `.hdr` in place of the extension. Its lines are a word, a colon and a value.

| Word | Meaning |
|---|---|
| `BANDS`, `ROWS`, `COLS` | number of bands, rows and columns |
| `DATATYPE` | `U1`, `U2`, `U4`, `U8`, `U16`, `S16`, `F32` or `F64` |
| `BYTE_ORDER` | `LSB` for low byte first; GDAL takes anything else as high byte first |
| `INTERLEAVING` | `BIL`, `BIP`, `BSQ` or `NA` (read as `BSQ`); GDAL takes `BIL` when the line is missing |
| `UL_X_COORDINATE`, `UL_Y_COORDINATE` | middle of the upper left pixel |
| `LR_X_COORDINATE`, `LR_Y_COORDINATE` | middle of the lower right pixel |
| `PROJECTION_NAME`, `PROJECTION_ZONE` | map projection |
| `PROJECTION_PARAMETERS` | a block with the numbers of the projection |

The pixel file has no header. In the types `U1`, `U2` and `U4` several pixels share a byte and the first pixel has the highest bits. Rows are packed one after another without a gap, so a row can start in the middle of a byte.

## Open questions and notes

- One search of public code found only copies of GDAL's reader.

## Sources

- Date: no source
- [GDAL genbindataset.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/frmts/raw/genbindataset.cpp)
- [GDAL manual, Generic Binary](https://gdal.org/en/stable/drivers/raster/genbin.html)

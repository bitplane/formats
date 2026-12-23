---
id: bsb
name: "BSB"
also_known_as: ["BSB/KAP", "KAP"]
kinds: ["scientific or geospatial"]
extensions: ["bsb", "kap", "cap", "bsb.txt", "kap.txt"]
mime_types: []
platforms: []
developers: ["Maptech", "NOAA"]
first_released: "~1994"
date_basis: "estimate, with a sourced limit of <=2000"
registry_ids:
  just_solve: "BSB"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "original software", "samples"]
---

# BSB

BSB (or BSB/KAP) is a file format used primarily for the storage and transmission of nautical charts. Although the format is commonly known as "BSB", the main file extension is actually .kap (or sometimes .cap), though .bsb files can also optionally be used. The main image data (as raster images) is found in .kap files, possibly with multiple images in separate files being part of a multi-page chart. The .bsb file, if present, has additional data pertaining to the chart as a whole. Additional metadata is contained in associated text files, generally stored with .bsb.txt and .kap.txt double extensions, or else names ending in "_bsb.txt" and "_kap.txt".

## How to recognise it

The start is text. Within the first lines there is one that starts with `BSB/`, or `NOS/` in older files. The bytes `1A 00` end the text.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| GEO/NOS and NO1 | not found | Older forms; the line `NOS/` in place of `BSB/` | [libbsb](http://libbsb.sourceforge.net/bsb_file_format.html), [GDAL](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/bsb.rst) |
| 1, 1.1, 2.0, 3.0, 3.07, 4.0 | not found | The number is in the line `VER/`; GDAL was tested with 1.1, 2.0 and 3.0 | as above |

## What opens it

| Program | What it does |
|---|---|
| GDAL | decodes the picture: versions 1.1, 2.0 and 3.0; open the .kap file, not the .bsb |
| XnView | named in its format list, depth unknown |
| [libbsb](http://libbsb.sourceforge.net/) (LGPL) | reads and writes; repairs damaged files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libbsb: The BSB file format](http://libbsb.sourceforge.net/bsb_file_format.html) by Stuart Cunningham
- [GDAL: BSB](https://gdal.org/drivers/raster/bsb.html)
### More links
- [NOAA Marine Chart Converter](http://www.paddlinglight.com/articles/tutorial/noaa-marine-chart-converter/)
- [Maptech BSB File Format](https://www.iho.int/iho_pubs/standard/S-64/RNC_Test_Data_Sets/BSB_TDS/BSB_Test_Dataset_Instructions_for_RNC.pdf) (the site refuses automated readers; not checked)
- [The BSB/KAP File Format](http://opencpn.org/ocpn/kap_format) (the site refuses automated readers; not checked)
- [BSB Test Data Set](http://www.iho.int/iho_pubs/standard/S-64/RNC_Test_Data_Sets/BSB_TDS/BSB_TDS.htm) (the site refuses automated readers; not checked)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None found yet.

## Technical specification

From libbsb's description. First comes text, one item per line, with a name of three letters and a slash: `VER` is the version, `BSB` holds name, number and size (`RA=width,height`), `KNP` the scale and the map projection, `RGB` a colour with its number, `REF` points with known position, and `PLY` the edge of the map. After `1A 00` comes one byte with the bits per pixel, 1 to 7. Each row starts with its number, 7 bits per byte. Runs follow: the upper bits of a byte are the colour, the lower ones the length, and the top bit says that the length goes on in the next byte. A zero byte ends the row. A table with the place of each row ends the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: [libbsb](http://libbsb.sourceforge.net/) (a library for it was written in November 2000)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BSB), CC0
- [gdal: `doc/source/drivers/raster/bsb.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/bsb.rst)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 67
- [libbsb: The BSB file format](http://libbsb.sourceforge.net/bsb_file_format.html)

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
needs: ["date", "original software"]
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

- [NOAA RNC Charts 2018](https://archive.org/details/noaa-rnc-charts-2018-raster): the full set of American sea charts of August 2018, one folder for each chart, for example `50/50.BSB`, `50/50_1.KAP` and `50/50_2.KAP` (not opened)
- [NOAA RNC](https://archive.org/details/NOAA_RNC): more charts as single files, for example `11006.bsb` and `11006_1.kap` (not opened)

## Original software

None found. In December 2026 archive.org was searched for Maptech and its programs. Only manuals and a [disc of land maps](https://archive.org/details/maptech-maine) of 1997 came up. The maker's [page of downloads in 2003](https://web.archive.org/web/20031202172220/http://www.maptech.com/support/downloads/index.cfm) has a form to choose a product, such as Offshore Navigator, and a kind of download, such as demos, which the web archive can't answer.

## Related formats

None found yet.

## Technical specification

From libbsb's description. First comes text, one item per line, with a name of three letters and a slash: `VER` is the version, `BSB` holds name, number and size (`RA=width,height`), `KNP` the scale and the map projection, `RGB` a colour with its number, `REF` points with known position, and `PLY` the edge of the map. After `1A 00` comes one byte with the bits per pixel, 1 to 7.

- **Number of the row:** counted from 1, with 7 bits per byte, the highest first. The top bit is set in every byte but the last.
- **Runs:** in the first byte the top bit says that the length goes on in the next byte. Below it are the bits of the colour, as many as the bits per pixel, and the rest is the start of the length. Each further byte adds 7 bits at the lower end. The colour is repeated length + 1 times.
- **End:** a zero byte ends the row. GDAL has seen rows that are one pixel short and fills them with 0.
- **Table:** at the end of the file, the place of each row in 4 bytes, high byte first. The last 4 bytes of the file are the place of this table.

In the older NO1 files, 9 has been added to every byte. Taking it off gives a normal file with `NOS/`.

## Open questions and notes

None recorded yet.

## Sources

- Date: [libbsb](http://libbsb.sourceforge.net/) (a library for it was written in November 2000)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BSB), CC0
- [gdal: `doc/source/drivers/raster/bsb.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/bsb.rst)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 67
- [libbsb: The BSB file format](http://libbsb.sourceforge.net/bsb_file_format.html)

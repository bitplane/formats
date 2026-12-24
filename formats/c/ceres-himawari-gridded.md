---
id: ceres-himawari-gridded
name: "CEReS gridded Himawari data"
also_known_as: ["Himawari-8/9 gridded data, V20151105 and V20190123", "geoss files"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["geoss", "dat", "bin", "bz2"]
mime_types: []
platforms: []
developers: ["CEReS, Chiba University"]
first_released: ">=2015"
date_basis: "sourced limit: the date of the first data"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# CEReS gridded Himawari data

The pictures of the Japanese weather satellites Himawari 8 and 9, moved from the satellite's view to a plain grid of longitude and latitude by the Center for Environmental Remote Sensing in Chiba. Each file is one channel at one time, without a header.

## How to recognise it

Nothing in the file tells what it is; go by the name and the size. The name is `YYYYMMDDhhmm.<band>.<number>.fld.geoss.bz2`, where the band is `ext`, `vis`, `sir` or `tir`. The file is packed with bzip2.

## Versions and variants

| Band | Size in pixels | Step in degrees | Numbers and satellite bands |
|---|---|---|---|
| ext | 24,000 × 24,000 | 0.005 | 01: band 3 |
| vis | 12,000 × 12,000 | 0.01 | 01: band 1, 02: band 2, 03: band 4 |
| sir | 6,000 × 6,000 | 0.02 | 01: band 5, 02: band 6 |
| tir | 6,000 × 6,000 | 0.02 | 01 to 04: bands 13 to 16; 05 to 10: bands 7 to 12 |
| 4 km files | 3,000 × 3,000 | 0.04 | All bands, already as physical values |

## What opens it

| Program | What it does |
|---|---|
| satpy | reads the full-size files, packed or not, in its reader `ahi_l1b_gridded_bin` |
| Himawari8_AtmosphericCorrection | Python scripts that read the unpacked files and remove the effect of the air |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CEReS, Himawari-8/9 gridded data](http://www.cr.chiba-u.jp/databases/GEO/H8_9/FD/index.html): the grid, the sizes, the byte order, the names and the changes between versions.
- [satpy, `ahi_l1b_gridded_bin.py`](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/ahi_l1b_gridded_bin.py): reads the files and turns the counts into values with the center's tables. Its repository has files for Claude and other helpers (`CLAUDE.md`, `AGENTS.md`), and many commits are marked as written with them.
- [Himawari8_AtmosphericCorrection, `AHI_AC.py`](https://github.com/Lw46/Himawari8_AtmosphericCorrection/blob/f0f1405ffb4805ecbfce66959e88745d8f920236/Use_LUT_FD/AHI_AC.py): a second reader.

## Samples

- [CEReS, Himawari-8/9 gridded data](http://www.cr.chiba-u.jp/databases/GEO/H8_9/FD/index.html): the center's own page leads to the files.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

**Full-size files:** 16-bit numbers without a sign, high byte first, with no header and no end mark. The first pixel is the north-west corner; a row goes from west to east, and the rows go from north to south. The grid covers 85° to 205° east and 60° north to 60° south. The value 65,535 marks a missing pixel.

The numbers are the counts of the satellite's own data. The center gives a table for each band that turns a count into a temperature or a reflection.

**4 km files:** names such as `YYYYMMDDhhmm.<band>.<number>.rad.fld.4km.bin.bz2`. The same grid with 3,000 × 3,000 points, as 4-byte floating-point numbers, high byte first. The word after the number says what they are: `rad` radiation, `rfc` and `rfy` reflection, `tbb` temperature. There are also files with the angles of the sun and the satellite, the time of each point, and latitude and longitude. Only the cloud flags (`cap.flg`) are 2-byte numbers without a sign.

## Open questions and notes

- The step of the pixels is in degrees, so a pixel covers less ground from west to east far from the equator.

## Sources

- [CEReS, Himawari-8/9 gridded data](http://www.cr.chiba-u.jp/databases/GEO/H8_9/FD/index.html)
- [satpy, `ahi_l1b_gridded_bin.py`](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/ahi_l1b_gridded_bin.py)
- [Himawari8_AtmosphericCorrection, `AHI_AC.py`](https://github.com/Lw46/Himawari8_AtmosphericCorrection/blob/f0f1405ffb4805ecbfce66959e88745d8f920236/Use_LUT_FD/AHI_AC.py)

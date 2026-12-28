---
id: fuji-bas-img-inf
name: "Fuji BAS image plate scan (IMG and INF)"
also_known_as: ["ISAC", "IS&C", "Image Save and Carry", "BAS2000", "BAS2500", "BAS5000", "MacBAS"]
kinds: ["scientific or geospatial"]
extensions: ["img", "inf"]
mime_types: []
platforms: []
developers: ["Fuji"]
first_released: "<=1998"
date_basis: "date in the comments of the IDL reader; it asks itself whether it was written in 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Fuji BAS image plate scan (IMG and INF)

Scans of Fuji's BAS image plate readers, used in biology and for X-ray pictures. The pixels lie in an `.img` file without a header; a small `.inf` text file gives size and scale. ImageJ's page calls the format ISAC, Image Save and Carry.

## How to recognise it

- An `.img` and an `.inf` file with the same name.
- The first line of the `.inf` file is `BAS_IMAGE_FILE`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ISAC Manager plug-in for ImageJ](https://imagej.net/ij/plugins/isac.html) | Opens the pair of files |
| [Bio-Formats](https://github.com/ome/bioformats) | Library, also inside ImageJ; its reader is called Fuji LAS 3000 |
| [ReciPro](https://github.com/seto77/ReciPro) | Program for crystallography; many of its latest changes are marked as written with an AI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ISAC Manager](https://imagej.net/ij/plugins/isac.html), says that the format was developed by the Japanese industry group for X-ray apparatus (JIRA)
- [read_bas2000.pro](https://github.com/CARS-UChicago/IDL_Detectors/blob/eb8c29f5a3b3c29eb9a51507376d41df2f0af931/read_bas2000.pro), a reader in IDL, with notes on each line
- [read_fujiIMG.m](https://github.com/sandialabs/SMASHtoolbox/blob/30c9bb2cedd66b8fe4d818e67e2fe2f665ad44c5/+SMASH/+FileAccess/@ImageFile/private/read_fujiIMG.m), Sandia's reader for Matlab
- [FujiReader.java](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/FujiReader.java), Bio-Formats' reader
- [ImageIO.cs](https://github.com/seto77/Crystallography/blob/667352b5833f3d0462f9ea5bd74b92f26084ffb9/Images/ImageIO.cs), ReciPro's reader, with a list of the lines

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "BAS2500", "BAS 1800", "Image Reader", "Image Gauge", "Science Lab", "MacBAS" and "BAS Reader".

## Related formats

- [Rigaku R-AXIS](../r/rigaku-r-axis.md), [mar345 image](../m/mar345.md): files of other image plate readers

## Technical specification

**.inf**, one item on each line:

| Line | Content |
| --- | --- |
| 1 | `BAS_IMAGE_FILE` |
| 2 | Name of the original file |
| 3 | Plate size in cm, for example `20*40` |
| 4 | Pixel size along a row, in micrometres |
| 5 | Pixel size across the rows |
| 6 | Bits for each pixel: 8, 10 or 16. The ImageJ plug-in also takes 12 and 32 |
| 7 | Pixels in a row |
| 8 | Number of rows |
| 9 | Sensitivity, for example 4000 |
| 10 | Latitude: how many powers of ten the scale covers, 1 to 5 |
| 11 | Date as text |
| 12 | Date as a number |
| 13 | Number of pixels that are too bright |
| 14 | Name of the machine on newer models, for example `IPR2500` |
| 15 | Comment |

**.img** has only pixels, unsigned, from the first row on. With 8 bits each takes one byte; with more bits each takes two, high byte first.

The values are a logarithm of the brightness, with 0 as "nothing". Sandia's reader calculates the brightness (PSL) as `(Rx * Ry / 10000) * (4000 / S) * 10^(L * (v / 2^bits - 0.5))`, with the pixel sizes Rx and Ry, the sensitivity S, the latitude L and the stored value v.

## Open questions and notes

- ReciPro uses a simpler formula, `10^(v * L / 2^bits) - 1`, which leaves out pixel size and sensitivity.
- ReciPro notes that files of MacBAS lack the first line.
- Bio-Formats takes line 14 as the name of the machine in every case.
- ReciPro also reads a related pair of Fuji files, `.img` with `.tem`, where lines 4 to 8 have the same meaning.

## Sources

- Date: [read_bas2000.pro](https://github.com/CARS-UChicago/IDL_Detectors/blob/eb8c29f5a3b3c29eb9a51507376d41df2f0af931/read_bas2000.pro)
- [ISAC Manager](https://imagej.net/ij/plugins/isac.html)
- [read_fujiIMG.m](https://github.com/sandialabs/SMASHtoolbox/blob/30c9bb2cedd66b8fe4d818e67e2fe2f665ad44c5/+SMASH/+FileAccess/@ImageFile/private/read_fujiIMG.m)
- [FujiReader.java](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/FujiReader.java)
- [ImageIO.cs](https://github.com/seto77/Crystallography/blob/667352b5833f3d0462f9ea5bd74b92f26084ffb9/Images/ImageIO.cs)

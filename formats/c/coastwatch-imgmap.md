---
id: coastwatch-imgmap
name: "CoastWatch IMGMAP (CWF)"
also_known_as: ["CWF", "image map"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["cwf", "cim", "sst"]
mime_types: []
platforms: ["DOS", "Windows", "Unix", "VMS"]
developers: ["National Oceanic and Atmospheric Administration"]
first_released: "<=1993"
date_basis: "sourced limit: the year of DECCON, a program that reads it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date"]
---

# CoastWatch IMGMAP (CWF)

Satellite pictures of coastal waters from NOAA's CoastWatch programme: sea surface temperature, visible light, clouds and viewing angles from the AVHRR instrument. Coastlines, grids and other drawings are kept in the same file as four extra bits for every pixel. NOAA gave out its CoastWatch pictures in this format until 2003.

## How to recognise it

The first two bytes are letters in the EBCDIC code: N (`D5`) and a letter from B on for the satellite. Nothing else serves as a signature. TrID's mark for [`.sst` files](../a/avhrr-sst-image.md) fits the first eight words of this header.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| not compressed | header of 2 × columns bytes; 16 bits per pixel, or 8 for a cloud mask | [CoastWatch Caribbean](https://cwcaribbean.aoml.noaa.gov/cwf.html) |
| compressed | header of 1,024 bytes; differences for the picture, runs for the drawings | [CoastWatch Caribbean](https://cwcaribbean.aoml.noaa.gov/cwf.html) |

## What opens it

| Program | What it does |
|---|---|
| [DECCON](https://cwcaribbean.aoml.noaa.gov/deccon.html) (DOS, Unix) | turns the files into GIF, TIFF, Sun raster or plain raster; given out with its C source |
| [CoastWatch Format Software Library, version 2](https://cwcaribbean.aoml.noaa.gov/cwfv2.html) (Windows, Unix) | reads and writes; given out with its source |
| Image Alchemy | reads and writes it under the name [AVHRR](../a/avhrr-sst-image.md), with the ending `.sst`; closed |
| Windows Image Manager (WIM) | reads the files; closed, still sold for Windows |

The downloads stand under Original software. None of the programs was run for this page. The CoastWatch utilities still mention the format in their documentation, but their public source no longer has a reader for it.

## Documentation

- [CWF](https://cwcaribbean.aoml.noaa.gov/cwf.html): header words, packing and values, by the Caribbean node of CoastWatch.
- [DECCON, USGS Open-File Report 96-19](https://pubs.usgs.gov/of/1996/0019/report.pdf): PDF. What the program does and how the values are turned into 8 bits; its `HEADER.DOC` and `IMGFILE.DOC` aren't printed in it.
- [CoastWatch Format Software Library and Utilities, user's guide](https://cwcaribbean.aoml.noaa.gov/software/cwf/doc/cwflib.pdf): PDF, November 1999. How the format relates to IMGMAP, and a C library to read and write it.

## Samples

None recorded yet.

## Original software

[CoastWatch Caribbean, software list](https://cwcaribbean.aoml.noaa.gov/software/) names these programs with their years. The addresses worked in December 2026; nothing was opened for this page:

- DECCON, 1993, for DOS and Unix: turns the files into GIF, TIFF, Sun raster or plain raster. By Bill Townsley and Rick Stumpf of the US Geological Survey, given out with its C source and a description of the header. [Version 1.5 for DOS](https://cwcaribbean.aoml.noaa.gov/software/deccon.v1.5.zip) (0.4 MB) and [for Unix](https://cwcaribbean.aoml.noaa.gov/software/deccon.v1.5.tar.Z) (2.2 MB). [Report with the manual of version 1.4](https://pubs.usgs.gov/of/1996/0019/report.pdf)
- [CoastWatch Image Plotting Software (CWIPS)](https://cwcaribbean.aoml.noaa.gov/cwips.html), 1994, by David J. Schwab and Glenn C. Muhr of NOAA's Great Lakes laboratory, in Fortran and with its source: [download](https://cwcaribbean.aoml.noaa.gov/software/unpkcwip.exe) (0.3 MB)
- [CCoast](https://cwcaribbean.aoml.noaa.gov/ccoast.html), 1995, for DOS: [download](https://cwcaribbean.aoml.noaa.gov/software/ccoast.exe) (0.5 MB) and [fonts](https://cwcaribbean.aoml.noaa.gov/software/fonts.exe)
- Windows Image Manager (WIM), 1998, by Mati Kahru: [maker's site](https://www.wimsoft.com/) with the current version, and [an older manual](https://archive.org/details/manualzilla-id-5693278)
- CoastWatch Format Software Library and Utilities, version 2, 1998, by Peter Hollemans. Version 2.3 of November 1999: source [for Unix](https://cwcaribbean.aoml.noaa.gov/software/cwf/source/cwf_2.3.tar.gz) and [for Windows](https://cwcaribbean.aoml.noaa.gov/software/cwf/source/cwf23.zip) (0.5 MB each), programs [for Windows 95](https://cwcaribbean.aoml.noaa.gov/software/cwf/win95/cwf23win.zip) and [for Linux](https://cwcaribbean.aoml.noaa.gov/software/cwf/linux/cwf_2.3_linux.tar.gz) (0.9 MB each); [its page](https://cwcaribbean.aoml.noaa.gov/cwfv2.html) also has those for HP-UX, IRIX and Solaris. [Manual](https://cwcaribbean.aoml.noaa.gov/software/cwf/doc/cwflib.pdf). Version 3 of 2003 has moved on to other formats

NOAA's own program was IDIDAS, which needed a special graphics board. VAX computers and PCs had small Fortran programs that unpacked the picture only.

## Related formats

- [AVHRR SST image](../a/avhrr-sst-image.md): the same format or its forerunner; the manual of Image Alchemy names IDIDAS, SSTMAP and IMGMAP together as its users
- SSTMAP: a similar format that NOAA used before this one; not described

## Technical specification

The header is made of 16-bit whole numbers. Their byte order isn't stated.

| Word | Meaning |
| --- | --- |
| 0 | Satellite, two EBCDIC letters: N and B for NOAA-6, C for NOAA-7 up to M for NOAA-17, without I |
| 1 | 0 morning, 1 afternoon satellite |
| 2 | Kind of data: 1 LAC, 2 GAC, 3 HRPT |
| 3 | Projection: 0 none, 1 Mercator, 2 polar stereographic, 3 even steps of latitude and longitude |
| 4–7 | First and last latitude, first and last longitude, × 128 |
| 8 | Resolution × 100 |
| 17, 18 | Columns and rows |
| 22 | Calibration |
| 24 | Contents: 1–5 a channel, 6 temperature, 7 plant index, 101–105 angles and time, 201–209 temperature by several formulas, 301 reflectance, 302 turbidity, 401 cloud mask |
| 25 | 0 visible, 1 infrared, 2 angles and time, 3 cloud mask, 4 drawings |
| 39 | 0 not compressed, 2 compressed |
| 50–82 | Times, errors and calibration of the first orbit; words 83–115 and 116–148 are the same for the second and third |

**Not compressed.** Visible and infrared pictures have two bytes per pixel. The first byte holds a sign bit (always 0) and the 7 highest bits of the value, the second byte the 4 lowest bits of the value and 4 bits for the drawings. Angles and times are 16-bit numbers. A cloud mask has one byte per pixel; each bit is the result of one test, 1 meaning cloud.

**Compressed.** Only visible and infrared pictures are compressed. First come the values of all pixels:

- For the first pixel, and whenever the difference to the pixel before is more than 63: two bytes. The upper half of the first byte is 1000 in binary, the 12 bits after it are the sign bit and the 11 bits of the value.
- Otherwise one byte. The highest bit is 0, the next bit is the sign (1 for minus), and the 6 lowest bits are the size of the difference.

Then come the drawings as pairs of bytes: a value and the number of pixels that have it.

**Values.** With v for the 11-bit number:

| Contents | Real value |
| --- | --- |
| Visible | albedo = v ÷ 20.47 |
| Infrared, v from 1 to 920 | (v − 1) × 0.1 + 178 kelvin |
| Infrared, v from 921 to 1720 | (v − 921) × 0.05 + 270 kelvin |
| Infrared, v from 1721 to 2047 | (v − 1721) × 0.1 + 310 kelvin |
| Angles | v ÷ 128 degrees |
| Time | v ÷ 100 hours |

## Open questions and notes

- The description numbers the bits of the one-byte form wrongly: it gives bits 6 to 0 to the difference and bit 7 to the sign, which leaves nine bits. The layout above is the only one that fits a limit of 63.
- The ending isn't fixed. A picture printed in a [NOAA report of 1994](https://archive.org/details/quarterly-report-sfsc_1994_second-quarter) has the line "IMGMAP Image" and a file name that ends in `.HS9`.
- Its sample code for the runs starts each run after the first at 0 and moves on without counting the new pixel. It also never writes the last run. Whether real files count one pixel too few isn't known.

## Sources

- Date: no source
- [CWF](https://cwcaribbean.aoml.noaa.gov/cwf.html)
- [CoastWatch Caribbean, software list](https://cwcaribbean.aoml.noaa.gov/software/)
- [USGS Open-File Report 96-19](https://pubs.usgs.gov/of/1996/0019/report.pdf)
- [CoastWatch Format Software Library and Utilities, user's guide](https://cwcaribbean.aoml.noaa.gov/software/cwf/doc/cwflib.pdf)
- [CoastWatch Utilities, user's guide 3.6.0](https://www.star.nesdis.noaa.gov/socd/coastwatch/cwf/cwutils_ug_3_6_0.pdf): until 2003
- [Image Alchemy user's manual, version 1.11](https://archive.org/details/manualzilla-id-5894277), Handmade Software, 1998, pages 105 and 106

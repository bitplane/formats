---
id: nmc-office-note-84
name: "NMC Office Note 84 packed grid"
also_known_as: ["ON84", "Office Note 84"]
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: ["IBM mainframe"]
developers: ["National Meteorological Center"]
first_released: "<=1985"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# NMC Office Note 84 packed grid

The packed format in which the US National Meteorological Center stored its weather maps on IBM mainframes: grids of pressure, wind, temperature and so on, from analyses and forecasts. It is older than [GRIB](../g/grib.md). One record holds one field, with a label of twelve words in front that says what the numbers are.

## How to recognise it

No signature. A record starts with a label of 48 bytes, and its length and a checksum are stored in the label (bytes 32 to 35).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| NCEPLIBS-w3emc | the weather service's Fortran library, reads and writes records with 16 bits per point |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NMC Office Note 84, 1 January 1988 version](http://cd.textfiles.com/graphics16000/FORMATS/FRMT_84/FRMT_N84.TXT): the label, the packing and all tables of code numbers
- [NCEPLIBS-w3emc, `w3ai01.f`](https://github.com/NOAA-EMC/NCEPLIBS-w3emc/blob/79ae159ec818679d0d935742fa6f2a3576ec6a39/src/w3ai01.f): unpacking
- [NCEPLIBS-w3emc, `w3ai00.f`](https://github.com/NOAA-EMC/NCEPLIBS-w3emc/blob/79ae159ec818679d0d935742fa6f2a3576ec6a39/src/w3ai00.f): packing, dated 1985

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [GRIB](../g/grib.md): another packed format for weather grids

## Technical specification

Everything has the high byte first. The label is twelve words of 32 bits:

| Word | Fields (bits) |
|---|---|
| 1 | Q, which quantity (12); S1, kind of first level (12); F1, first time (8) |
| 2 | T, what the times mean (4); C1 (20) and E1 (8), first level |
| 3 | M, what the levels mean (4); X, exceptions (8); S2, kind of second level (12); F2, second time (8) |
| 4 | N (4); C2 (20) and E2 (8), second level |
| 5 | CD and CM, day and month in the climate record (8 each); KS, how it was derived (8); K, which grid (8) |
| 6 | internal; the first byte tells which run gave the first guess (0 = AVN, 1 = FNL) |
| 7 | year, month, day, hour (8 each) |
| 8 | R, run (8); G, the program that made it (8); J, number of points (16) |
| 9 | B, length of the record in bytes (16); Z, exclusive OR of its 16-bit words (16) |
| 10 | A, reference value, an IBM floating-point number |
| 11 | P, bits per point (4); number of further records (4); reserved (8); n, scale (16, signed) |
| 12 | reserved |

A level is C × 10^E. C and E have a sign bit and a size, not two's complement.

**Points.** P is 0 for 16 bits per point; 2, 4, 8 and 12 stand for themselves. Every point is a signed number H, and its value is A + H × 2^(n − 15), or in general A + H × 2^(n − (P − 1)). Points run from left to right, and rows **from bottom to top**.

The grid K, the quantity Q and most other fields are numbers from tables in the note. Fields made of spectral coefficients unpack to pairs of floating-point numbers.

## Open questions and notes

- The library's programs put the number of points in word 12 and set J to 0 when a grid has more than 32,743 points. The note calls word 12 reserved.

## Sources

- [NMC Office Note 84, 1 January 1988 version](http://cd.textfiles.com/graphics16000/FORMATS/FRMT_84/FRMT_N84.TXT)
- [NCEPLIBS-w3emc, `w3ai01.f`](https://github.com/NOAA-EMC/NCEPLIBS-w3emc/blob/79ae159ec818679d0d935742fa6f2a3576ec6a39/src/w3ai01.f)
- [NCEPLIBS-w3emc, `w3ai00.f`](https://github.com/NOAA-EMC/NCEPLIBS-w3emc/blob/79ae159ec818679d0d935742fa6f2a3576ec6a39/src/w3ai00.f)

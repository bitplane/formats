---
id: specx-map
name: "SPECX map"
also_known_as: ["SPECX map file"]
kinds: ["scientific or geospatial"]
extensions: ["sdf", "map"]
mime_types: []
platforms: []
developers: ["Rachael Padman"]
first_released: "1994"
date_basis: "first version of the code that writes the HDS form; older VMS forms existed before"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "second reader"]
---

# SPECX map

SPECX is a program for spectra from radio telescopes, above all the James Clerk Maxwell Telescope. A map file holds the spectra measured at the points of a grid on the sky, so it is a picture with a spectrum in each pixel.

## How to recognise it

- Versions 4.1 and 4.2 are HDS files: `53 44 53` ("SDS") and a version byte at the start. The tree has the extension `SPECX_MAP`.
- Older `.map` files have no signature that is described.

## Versions and variants

| Version | Form |
| --- | --- |
| 2 and 3 | Own binary form of VAX/VMS, `.map` |
| 4.0 | Own binary form of a beta version of SPECX 6.4; only for the kind of computer that wrote it |
| 4.1 | NDF tree with a separate NDF for each spectrum |
| 4.2 | NDF tree with all spectra in one array; SPECX turns 4.1 files into this |

The layout of versions 2 to 4.0 was not looked at. SPECX's source describes the same header as a block of 128 bytes, which may be how those versions stored it.

## What opens it

| Program | What it does |
|---|---|
| [Starlink software](https://github.com/Starlink/starlink) | SPECX2NDF in its CONVERT package turns a version 4.2 map into a three-dimensional NDF. SPECX itself is there too |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [mv4_mapnew.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/specx/mv4/mv4_mapnew.f), the part of SPECX that creates a map
- [MAPHD](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/specx/inc/MAPHD), the header as SPECX keeps it in memory
- [specx2ndf.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/convert/specx2ndf.f), [con_spcpy.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/convert/libcon/con_spcpy.f) and [con_wcspx.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/convert/libcon/con_wcspx.f), Starlink's converter
- [SUN/17, SPECX](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/specx/docs/sun17/sun17.tex), LaTeX source; it lists the versions

## Samples

None recorded yet.

## Original software

- SPECX

## Related formats

- [Starlink NDF and HDS](../s/starlink-ndf.md): the container and the tree this format is built on

## Technical specification

The bytes of the container are on the page [Starlink NDF and HDS](../s/starlink-ndf.md). A version 4.2 map is an NDF with these items:

| Item | Type | Content |
| --- | --- | --- |
| `DATA_ARRAY` | 32-bit integer, columns x rows | Number of the spectrum at each point of the grid, from 1. Any other value: not measured |
| `MORE.POSN` | 32-bit float, points x spectra | An NDF with all spectra |
| `MORE.SPECX_MAP` | Structure | Header of the map |
| `MORE.SPECX` | Structure | Header of the spectra, such as frequencies, system temperature and date |

Items of `SPECX_MAP`:

| Item | Type | Content |
| --- | --- | --- |
| `NAME`, `ID` | Text of 12 and 40 characters | Name of the owner, and title |
| `VERSION` | Float | Version of the map format |
| `RAM_DECM` | 2 doubles | Right ascension and declination of the centre |
| `CELLSIZE` | 2 floats | Width and height of a grid cell in seconds of arc |
| `POSANGLE` | Float | Position angle of the y axis |
| `MNSTEP` | 2 integers | Number of columns and rows |
| `NPTS1` | Integer | Points per spectrum |
| `NSPEC` | Integer | Number of spectra |
| `IHEAD` | Integer | 1 as soon as the map has a spectrum |
| `NREDT` | Integer | Size of the index of the older versions, in blocks |
| `ID1` | Integer | Spare |

The rows are stored upside down: SPECX has an error there, and Starlink's converter turns the picture over instead of correcting SPECX. The value 9999 marks a bad point in a spectrum.

## Open questions and notes

- The converter and SPECX were both kept by Starlink. No independent reader was found.

## Sources

- Developer: [SUN/17](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/specx/docs/sun17/sun17.tex)
- [mv4_mapnew.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/specx/mv4/mv4_mapnew.f)
- [MAPHD](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/specx/inc/MAPHD)
- [specx2ndf.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/convert/specx2ndf.f)
- [con_spcpy.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/convert/libcon/con_spcpy.f)
- [con_wcspx.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/convert/libcon/con_wcspx.f)

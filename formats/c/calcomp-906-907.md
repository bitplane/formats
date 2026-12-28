---
id: calcomp-906-907
name: "CalComp 906/907 plotter language"
also_known_as: ["CalComp 906", "CalComp 907"]
kinds: ["vector"]
extensions: ["906", "907"]
mime_types: []
platforms: []
developers: ["CalComp"]
first_released: "<=1981"
date_basis: "sourced limit: CalComp's own Fortran routines for the 906 and 907 controllers are of September 1981"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "second reader"]
---

# CalComp 906/907 plotter language

The language of CalComp's pen plotters, named after the controllers 906 and 907. A drawing is a row of pen movements packed in short records. Later plotters by other makers read it too, so programs also wrote it to files.

## How to recognise it

There is no fixed signature. A record starts with one or two sync characters, usually the byte 2, and ends with an end character, usually the byte 3. A checksum may stand just before the end.

The endings `.906` and `.907` are known only from a list of file endings.

## Versions and variants

- 906: the base set of commands
- 907: adds circles, dashed lines and rotation
- 951 and EPP: related sets with more commands; EPP adds colours

## What opens it

| Program | What it does |
|---|---|
| [Calcomp](https://github.com/ew027/Calcomp/tree/3a75353af8bafefd4723ed58f86fc28a5067038d), .NET library with source | reads 907 files; its tool Calcomp2Png makes PNG pictures. Text, circles and dashed lines are missing |
| Océ 9800 and Xerox wide-format printers | print the files |
| Windows 3.1 plotter driver "CalComp 907" | writes the language |

## Documentation

- [Océ 9800, manual](https://archive.org/details/manualzilla-id-5907833): pages 155 to 161 list the commands
- [Xerox Web Print Manager, guide](https://archive.org/details/manualzilla-id-7258882): page 39 has the settings for a CalComp file, such as step size, sync characters and checksum
- [LAMPS plotting guide, CalComp](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/PLOTTING/GUIDE/CALCOMP.RNO): how a mapping program of the 1980s wrote the records
- [Microsoft Q109202](https://github.com/jeffpar/kbarchive/blob/e92bde762b1e21a563dceee279473b0a44eb8075/txt/109/Q109202.TXT): the CalComp 907 driver of Windows 3.1
- [CalComp's Fortran routines for the 906 and 907](http://history.dcs.ed.ac.uk/archive/apps/edwin/calcomp/vax.for), 1981 and 1982, as text: how the maker itself wrote the records. The University of Edinburgh keeps them
- [Source of the library Calcomp](https://github.com/ew027/Calcomp/blob/3a75353af8bafefd4723ed58f86fc28a5067038d/Calcomp/CalcompReader.cs), with the [movements](https://github.com/ew027/Calcomp/blob/3a75353af8bafefd4723ed58f86fc28a5067038d/Calcomp/Delta.cs)

## Samples

None was found.

## Original software

None was found.

## Related formats

- [CalComp raster format (CCRF)](../c/calcomp-raster-format.md): CalComp's format for pictures made of dots
- [HP-GL](../h/hp-gl.md): the plotter language of Hewlett-Packard, which is text

## Technical specification

The Océ manual lists these commands. Each is one byte, some with values after it:

| Code (hexadecimal) | Meaning |
|---|---|
| 00 | nothing |
| 01 | search address; 999 or 9999 ends the plot |
| 02, 03 | pen down, pen up |
| 04 | choose a pen |
| 05, 06 | text, and its size |
| 07 | number base for the movements |
| 08 | escape codes |
| 09 | scale |
| 0A | pause |
| 0B | pass-through |
| 0C | circle (907) |
| 0D | dashed line (907) |
| 0E | extended commands |
| 0F | end of plot |
| 10 to 3F | movement of the pen from the last point |

The codes 03 to 07 are read from the order of the manual's list, which prints no numbers beside them. The library Calcomp agrees on 02, 03, 04 and 07.

The rest of this part comes from the source of that library. It reads files in which every byte is raised by a fixed number, the bias. The bias is 32 there, so that the data is readable text:

- A record is `02`, the bias, the commands and `03`.
- After code 07 comes the number base minus 1. Base 95 is common.
- Numbers of several bytes have the highest digit first, in that number base. The search address has three digits.

A movement from 10 to 3F (hexadecimal) says how many digits x and y have. Take 16 from it and divide by 4:

| Result | Digits of x | Digits of y |
|---|---|---|
| 0, 1, 2 | 3, 2, 1 | 3, 2, 1 |
| 3, 4, 5 | 3, 2, 1 for one of them | none for the other |
| 6 | 2 | 3 |
| 7 | 1 | 3 |
| 8 | 3 | 2 |
| 9 | 3 | 1 |
| 10 | 1 | 2 |
| 11 | 2 | 1 |

The remainder gives the signs: 1 means x is negative, 2 means y is, 3 means both. For the results 3 to 5 it is different: 0 is y, 1 is x negative, 2 is x and 3 is y negative.

The step size isn't in the file. Common values are 400 steps to the centimetre for the 906, 800 for the 907, and 2032 to the inch.

## Open questions and notes

None recorded yet.

## Sources

- [Océ 9800, manual](https://archive.org/details/manualzilla-id-5907833)
- [Xerox Web Print Manager, guide](https://archive.org/details/manualzilla-id-7258882)
- [LAMPS plotting guide, CalComp](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/PLOTTING/GUIDE/CALCOMP.RNO)
- [Microsoft Q109202](https://github.com/jeffpar/kbarchive/blob/e92bde762b1e21a563dceee279473b0a44eb8075/txt/109/Q109202.TXT)
- Date: [CalComp's Fortran routines](http://history.dcs.ed.ac.uk/archive/apps/edwin/calcomp/vax.for), marked September 1981
- [Library Calcomp](https://github.com/ew027/Calcomp/tree/3a75353af8bafefd4723ed58f86fc28a5067038d)

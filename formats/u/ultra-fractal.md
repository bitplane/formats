---
id: ultra-fractal
name: "Ultra Fractal fractal"
also_known_as: ["UFR"]
kinds: ["raster"]
extensions: ["ufr"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Frederik Slijkerman"]
first_released: "<=1997"
date_basis: "sourced limit: version 1.0 of the program, 22 April 1997"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "reverse engineering"]
---

# Ultra Fractal fractal

A finished fractal picture of Ultra Fractal together with everything needed to calculate it again.

## How to recognise it

Starts with the text `UltraFractal`.

## Versions and variants

The maker says that the form of the file didn't change from version 3 to version 4. Other files of the program:

- `.upr` holds only the settings of fractals, any number of them, as text and without a picture. Those longer than 2 KB are packed when they are saved, unless this is switched off
- `.ufm`, `.ucl` and `.uxf` hold formulas, `.ulb` parts of formulas, `.ugr` colour gradients

## What opens it

| Program | What it does |
|---|---|
| Ultra Fractal (Windows, macOS, closed) | reads and writes the file. It saves pictures in common formats too |

The program was not run for this page.

## Documentation

The maker describes what is in the file, but calls the format its own and doesn't describe the bytes.

- [Fractal files](https://ultrafractal.com/help/fractalwindows/fractalfiles.html), from the maker's help
- [Parameter files](https://ultrafractal.com/help/fractalwindows/parameters.html), the same for `.upr`
- [Types of files](https://ultrafractal.com/help/browsers/filetypes.html) of the program
- [Compatibility with version 3](https://www.ultrafractal.com/kb/uf3-compatibility.html)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/u/ufr.trid.xml), made from 6 files

## Samples

None recorded yet.

## Original software

- [Ultra Fractal](https://www.ultrafractal.com/), the maker's site with the present version
- Ultra Fractal 1.0 (22 April 1997), in the [list of the PsL library](http://cd.textfiles.com/pslv5nv09/FILES.BBS) as `UF10.ZIP`. It was not downloaded for this page

## Related formats

- [FRA (Fractint)](../f/fra-fractint.md): the settings files (`.par`) of Fractint can be read by Ultra Fractal
- [Fractal flame parameters](../f/fractal-flame.md)

## Technical specification

One file holds one fractal: the finished dots of the picture and all the settings. The files looked at for TrID's definition all have the words `LINEAR`, `FILENAME`, `FORMULA` and `GRADIENT` in them, so at least a part of the settings is stored as text.

The bytes after the start aren't described anywhere that was found.

## Open questions and notes

- Save a small fractal in one colour and look for the dots

## Sources

- The date: [list of the PsL library](http://cd.textfiles.com/pslv5nv09/FILES.BBS)
- [Fractal files](https://ultrafractal.com/help/fractalwindows/fractalfiles.html)
- [Parameter files](https://ultrafractal.com/help/fractalwindows/parameters.html)
- [Types of files](https://ultrafractal.com/help/browsers/filetypes.html)
- [Compatibility with version 3](https://www.ultrafractal.com/kb/uf3-compatibility.html)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/u/ufr.trid.xml)

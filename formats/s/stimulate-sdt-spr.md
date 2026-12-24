---
id: stimulate-sdt-spr
name: "Stimulate SDT and SPR"
also_known_as: ["SDT", "SPR"]
kinds: ["scientific or geospatial"]
extensions: ["sdt", "spr"]
mime_types: []
platforms: []
developers: []
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "original software", "second reader"]
---

# Stimulate SDT and SPR

Stimulate was a program for brain scans from the University of Minnesota. It stores a picture as two files: a text file ending in `.spr` that describes it, and a file ending in `.sdt` with the plain pixels.

## How to recognise it

- The `.spr` file is text with lines such as `numDim: 3` and `dataType: WORD`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ITK](https://itk.org/) | A library; reads and writes the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [README of ITK's reader](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/Stimulate/README.md), which quotes the file format chapter of Stimulate's User's Guide
- [itkStimulateImageIO.cxx](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/Stimulate/src/itkStimulateImageIO.cxx), ITK's reader and writer

## Samples

None recorded yet.

## Original software

Stimulate, by the Center for Magnetic Resonance Research of the University of Minnesota. No copy was looked for.

## Related formats

- [AFNI BRIK / HEAD](../a/afni-brik-head.md), [Analyze AVW](../a/analyze-avw.md): other brain scan formats of a header and a data file

## Technical specification

Each line of the `.spr` file is a name, a colon and one or more values.

| Name | Value |
| --- | --- |
| numDim | Number of dimensions, at most 4 in ITK |
| dim | Number of pixels in each dimension |
| dataType | BYTE (8 bits), WORD (16), LWORD (32), REAL (floating point) or COMPLEX |
| origin | Place of the centre of the first pixel |
| fov | Field of view in each dimension |
| interval | Distance between the centres of two pixels |
| endian | `ieee-be` or `ieee-le`, the byte order of the pixels |
| displayRange | Smallest and largest value to show |
| fidName | Name of the data file, says the guide |
| sdtOrient | Direction of the slices, for example `sag` |
| stimFileName | Name of the data file, by ITK's source |

ITK writes the name into `stimFileName` and ignores `fidName`. Without `stimFileName` it looks for the same name with `.sdt` added, and then for the same name with `.sdt` in place of `.spr`.

The names `endian` and `stimFileName` aren't in the part of the guide that ITK quotes.

## Open questions and notes

- ITK reads only pixels with the most significant byte first and refuses `ieee-le`.
- ITK looks for the text `WORD` before `LWORD`, so by its source it takes 32-bit files for 16-bit ones. This wasn't tried.

## Sources

- Date: no source
- [README of ITK's reader](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/Stimulate/README.md)
- [itkStimulateImageIO.cxx](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/Stimulate/src/itkStimulateImageIO.cxx)

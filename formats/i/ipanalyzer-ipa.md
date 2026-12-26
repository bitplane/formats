---
id: ipanalyzer-ipa
name: "IPAnalyzer IPA"
also_known_as: ["IPA image"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["ipa"]
mime_types: []
platforms: ["Windows"]
developers: ["Yusuke Seto"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification", "date"]
---

# IPAnalyzer IPA

IPA is the file in which IPAnalyzer saves a picture from an X-ray detector after it has corrected the distortion. IPAnalyzer turns the rings of a powder pattern into a curve. The file holds the brightness of every pixel together with what the program needs for that: the middle of the rings, the size of a pixel, the distance to the detector and the wavelength.

## How to recognise it

The file is XML. Its outermost element is `IPAImage`.

## Versions and variants

- **Version 1.0** has the pixels in `IntensityDouble`.
- **Version 0** has whole numbers in `Intensity` and one `Scale` for all of them.

## What opens it

| Program | What it does |
|---|---|
| [IPAnalyzer](https://github.com/seto77/IPAnalyzer) (C#) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IPAnalyzer manual, main window](https://github.com/seto77/IPAnalyzer/blob/314cdd6aed8206e8908cd6a95c567fa1c4b74244/docs/src/en/1-main-window.md), on saving pictures
- [Source of the reader and writer](https://github.com/seto77/Crystallography/blob/667352b5833f3d0462f9ea5bd74b92f26084ffb9/Images/ImageIO.cs), shared by IPAnalyzer and ReciPro

## Samples

None recorded yet.

## Original software

[IPAnalyzer](https://github.com/seto77/IPAnalyzer), free, for Windows. Its [README](https://github.com/seto77/IPAnalyzer/blob/314cdd6aed8206e8908cd6a95c567fa1c4b74244/README.md) says that it has been developed since 2005.

## Related formats

- [ADSC and d*TREK image (SMV)](../a/adsc-smv.md) and [Rigaku R-AXIS](../r/rigaku-r-axis.md), pictures from detectors that the same program reads

## Technical specification

The file is what the XML serialiser of .NET writes for one object. The object has these fields, each an element of its own:

| Element | Contents |
|---|---|
| `Version` | 1.0 |
| `Intensity` | list of whole numbers, for version 0 |
| `IntensityDouble` | list of floating numbers, one for each pixel |
| `Scale` | factor for `Intensity` |
| `Width`, `Height` | size in pixels |
| `Center` | middle of the pattern, with `X` and `Y` |
| `Resolution` | size of a pixel, the same in both directions |
| `WaveProperty` | the X-rays used |
| `CameraLength` | distance to the detector |
| `FilmBlur` | a number, 200 unless something else is set |

The list has the pixels row by row. In version 0 the brightness is the whole number times `Scale`. In any other version `IntensityDouble` is taken as it is, without `Scale`.

## Open questions and notes

- The reader takes the list as it is and doesn't compare its length with width times height.
- The source doesn't name the units of `Resolution` and `CameraLength` at this place.
- No second reader is known. None was searched for in depth.
- Still to find: the names of the parts of WaveProperty
- Still to find: the year when IPAnalyzer first wrote it

## Sources

- Date: no source
- [IPAnalyzer manual, main window](https://github.com/seto77/IPAnalyzer/blob/314cdd6aed8206e8908cd6a95c567fa1c4b74244/docs/src/en/1-main-window.md)
- [Source of the reader and writer](https://github.com/seto77/Crystallography/blob/667352b5833f3d0462f9ea5bd74b92f26084ffb9/Images/ImageIO.cs)

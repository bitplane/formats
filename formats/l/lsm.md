---
id: lsm
name: "LSM"
also_known_as: ["Zeiss LSM"]
kinds: ["scientific or geospatial"]
extensions: ["lsm"]
mime_types: []
platforms: []
developers: ["Carl Zeiss"]
first_released: "<=2003"
date_basis: "sourced; Bio-Formats lists a specification from 12 March 2003"
registry_ids:
  just_solve: "LSM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# LSM

A microscope file from the Laser Scanning Microscopes of Carl Zeiss, such as the LSM 510 and 710. It is a [TIFF](../t/tiff.md) file with extra data.

## How to recognise it

A TIFF file with tag 34412.

## Versions and variants

These are versions of Zeiss' document:

| Version | Date | What changed | Source |
|---|---|---|---|
| 3.2 | 12 March 2003 | Not found | [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/zeiss-lsm.html) |
| 5.5 | 23 November 2009 | Not found | [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/zeiss-lsm.html) |
| 6.0 | 28 September 2010 | Not found | [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/zeiss-lsm.html) |

## What opens it

| Program | What it does |
|---|---|
| [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/zeiss-lsm.html) | reads the pictures and the extra data, also from an `.mdb` database that lists several files |
| Zeiss LSM Image Browser | the maker's free viewer |
| ImageJ | with the LSM Toolbox or LSM Reader plug-in |
| [PyLibTiff](https://github.com/pearu/pylibtiff) (Python) | reads it, according to the ArchiveTeam wiki |
| Pillow, ImageMagick, image-rs | only as a TIFF file; the extra data may be ignored |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats page](https://bio-formats.readthedocs.io/en/stable/formats/zeiss-lsm.html). It says the Bio-Formats team has specifications but may not share them.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): the file structure

## Technical specification

A TIFF file. Tag 34412 points to Zeiss' own block, which describes depth, time, channels and the size of a pixel. It leads to further blocks about the recording, the lasers, the tracks, the detectors and the filters.

## Open questions and notes

- The ArchiveTeam wiki reads LSM as "Light Sheet Microscope". Bio-Formats, which works from Zeiss' document, says Laser Scanning Microscope.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/LSM), CC0
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- <https://bio-formats.readthedocs.io/en/stable/formats/zeiss-lsm.html>
- [Bio-Formats: `ZeissLSMReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/ZeissLSMReader.java)

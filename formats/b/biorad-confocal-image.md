---
id: biorad-confocal-image
name: "BioRad confocal image"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["pic"]
mime_types: []
platforms: []
developers: []
first_released: "~1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "BioRad confocal image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# BioRad confocal image

A BioRad confocal image is an image from a type of microscope used in health and research imaging applications, which uses a stepper motor to collect a series of images of a three-dimensional object which can be used in both 2-D and 3-D imaging.

## How to recognise it

Bytes `0x39 0x30` appear at offset 54.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| netpbm bioradtopgm | decodes the picture |
| Bio-Formats | decodes the picture: its source reads the pixels, and the side files with settings |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): bioradtopgm
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

### More links

- [Why use a confocal microscope?](http://depts.washington.edu/keck/intro.htm)
- [Over the rainbow: 25 years of confocal imaging](http://www.biotechniques.com/multimedia/archive/00003/BTN_A_000112798_O_3722a.pdf)
- [Brochure on BioRad Radiance systems](http://www.mrc-lmb.cam.ac.uk/rlw/text/tutorials/fluorescence_microscopy/Radiance2100Brochure.pdf)
- [Confocal Bio-Rad MRC 1024](http://isu.technion.ac.il/ISU/Templates/showpage.asp?DBID=1&LNGID=1&TMID=84&FID=575&PID=1014)
- [Start-up directions: BioRad MRC 600](http://www.uq.edu.au/sbms/calm/documents/MRC_600.pdf)
- [Methods and Applications of Three-Color Imaging for Laser Scanning Confocal Microscopy](http://www.microscopyu.com/articles/confocal/threecolorconfocal.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### File format info

- [A message discussing the file format](http://lists.umn.edu/cgi-bin/wa?A2=ind9704&L=confocalmicroscopy&P=963)

### File conversion and manipulation info

- [Using Object-Image with Confocal Microscope Images](http://depts.washington.edu/rubelab/protocols/ObjectImage&Confocal.html)
- [NIH docs on manipulating confocal images](http://rsb.info.nih.gov/nih-image/more-docs/confocals.html)
- [Converting TIFF to PIC file](http://lists.umn.edu/cgi-bin/wa?A2=ind9601&L=confocalmicroscopy&P=12824)

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BioRad_confocal_image), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `sources/p3/bf/BioRadReader.java` (survey file; public link needed) (github.com/ome/bioformats)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 71

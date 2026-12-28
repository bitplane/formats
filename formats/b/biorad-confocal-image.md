---
id: biorad-confocal-image
name: "BioRad confocal image"
also_known_as: ["Bio-Rad PIC"]
kinds: ["scientific or geospatial"]
extensions: ["pic"]
mime_types: []
platforms: []
developers: ["Bio-Rad"]
first_released: "~1987"
date_basis: "estimate, with a sourced limit of <=1993"
registry_ids:
  just_solve: "BioRad confocal image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# BioRad confocal image

A BioRad confocal image is an image from a type of microscope used in health and research imaging applications, which uses a stepper motor to collect a series of images of a three-dimensional object which can be used in both 2-D and 3-D imaging.

## How to recognise it

The bytes at offset 54 are `39 30`. The extension is `.pic`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 4.2 | 16 December 1996 | not found | [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/bio-rad-pic.html) |
| 4.5 | not found | not found | as above |

## What opens it

| Program | What it does |
|---|---|
| netpbm bioradtopgm | decodes the picture |
| Bio-Formats | decodes the picture: its source reads the pixels, and the side files with settings |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

- [Bio-Formats: Bio-Rad PIC](https://bio-formats.readthedocs.io/en/stable/formats/bio-rad-pic.html)
- [Bio-Formats: `BioRadReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/BioRadReader.java)
- [netpbm: `bioradtopgm`](https://netpbm.sourceforge.net/doc/bioradtopgm.html)
### More links
- [Why use a confocal microscope?](http://depts.washington.edu/keck/intro.htm)
- [Using Object-Image with Confocal Microscope Images](http://depts.washington.edu/rubelab/protocols/ObjectImage&Confocal.html)
- [Over the rainbow: 25 years of confocal imaging](http://www.biotechniques.com/multimedia/archive/00003/BTN_A_000112798_O_3722a.pdf) (the site refuses automated readers; not checked)
- [Brochure on BioRad Radiance systems](http://www.mrc-lmb.cam.ac.uk/rlw/text/tutorials/fluorescence_microscopy/Radiance2100Brochure.pdf) (the site refuses automated readers; not checked)

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for LaserSharp and Confocal Assistant and had neither. The maker's site, www.bio-rad.com, refuses automated readers, so it was not looked at.

## Related formats

- [Bio-Rad Gel 1SC](../b/bio-rad-gel-1sc.md): pictures of gels by the same company

## Technical specification

From the source of Bio-Formats. The header has 76 bytes, and numbers are little-endian, 2 bytes each unless noted.

| Offset | Content |
|---|---|
| 0 | width |
| 2 | height |
| 4 | number of pictures |
| 6 | darkest and brightest value to show |
| 10 | not zero if there are notes (4 bytes) |
| 14 | 0 for 16 bits per pixel, else 8 bits |
| 54 | the number 12345 |

The pictures follow without packing. After them come the notes, each with a link to the next, a type, a place and a text. They tell the size of a pixel and the settings of the microscope.

## Open questions and notes

- Bio-Formats has two specifications by the maker but may not pass them on.
- The microscope branch now belongs to ZEISS, says Bio-Formats.

## Sources

- Date: [netpbm: `bioradtopgm`](https://netpbm.sourceforge.net/doc/bioradtopgm.html) (this reader is from 1993)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BioRad_confocal_image), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 71
- [Bio-Formats: Bio-Rad PIC](https://bio-formats.readthedocs.io/en/stable/formats/bio-rad-pic.html)

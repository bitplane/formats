---
id: mirax-mrxs
name: "MIRAX slide (MRXS)"
also_known_as: ["Zeiss MIRAX", "3DHISTECH MRXS"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["mrxs"]
mime_types: []
platforms: ["Windows"]
developers: ["3DHISTECH", "Zeiss"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# MIRAX slide (MRXS)

The files of the MIRAX slide scanners, which photograph a whole microscope slide in many overlapping parts. A slide is one `.mrxs` file and a folder of the same name, with a text file that describes everything, an index, and a few large files with the pictures.

## How to recognise it

Next to `name.mrxs` is a folder `name` with a file `Slidedat.ini` in it. The index begins with the version `01.02` as text.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| slides before 1.9 | the flag in the list of places is always 0 | OpenSlide |
| 1.9 and later | the flag is 1 where pictures exist | OpenSlide |
| 2.2 and later | the list of places is packed with deflate and kept under another name | OpenSlide |

The number is `CURRENT_SLIDE_VERSION` in `Slidedat.ini`.

## What opens it

| Program | What it does |
|---|---|
| OpenSlide (C) | reads |
| bioformats2raw (Java) | reads, including slides with fluorescence, and converts them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenSlide: MIRAX format](https://openslide.org/formats/mirax/): the index, the data files and the list of places.
- [OpenSlide's reader](https://github.com/openslide/openslide/blob/d2236a83cd4bffcab49cc0b8a95b5e4597656a93/src/openslide-vendor-mirax.c): the names in `Slidedat.ini` and how the parts are put together.
- [bioformats2raw: MiraxReader.java](https://github.com/glencoesoftware/bioformats2raw/blob/8494bfff993d860ef2d1c7f9782e270765da9c21/src/main/java/com/glencoesoftware/bioformats2raw/MiraxReader.java): a second reader, with more kinds of pictures.

## Samples

- [OpenSlide's test data](https://openslide.cs.cmu.edu/download/openslide-testdata/Mirax/)

## Original software

- [SlideViewer 2.9.0](https://partners.3dhistech.com/software-downloads/): the maker's page for downloads, for Windows
- [SlideViewer](https://www.3dhistech.com/software/slide-viewer/): what the viewer does

The program of the scanner itself is not offered there.

## Related formats

- [Hamamatsu VMS](../h/hamamatsu-vms.md) and [Hamamatsu NDPI](../h/hamamatsu-ndpi.md), formats of another maker's slide scanners.
- [SZI (Smart Zoom Image)](../s/szi.md), a plain format for the same purpose.

## Technical specification

**`Slidedat.ini`** has sections in square brackets and lines `KEY = value`.

| Section and key | Meaning |
| --- | --- |
| `GENERAL`: `SLIDE_ID` | ID of the slide |
| `IMAGENUMBER_X`, `IMAGENUMBER_Y` | Number of pictures across and down, on the finest level |
| `OBJECTIVE_MAGNIFICATION` | Magnification of the lens |
| `CameraImageDivisionsPerSide` | Into how many pictures each photo was cut, per side |
| `VIMSLIDE_SLIDE_BITDEPTH` | Bits per value; 8 if missing |
| `HIERARCHICAL`: `INDEXFILE` | Name of the index |
| `HIER_COUNT`, `HIER_0_NAME`, `HIER_0_COUNT`, `HIER_0_VAL_0_SECTION` | Lists of the levels; each value has a section of its own |
| `NONHIER_…` | The same for everything else, such as the list of places, the label and the preview |
| `DATAFILE`: `FILE_COUNT`, `FILE_0` … | Names of the data files |

The section of a level gives the size of a picture (`DIGITIZER_WIDTH`, `DIGITIZER_HEIGHT`), the size of a pixel in micrometres, the overlap of the photos (`OVERLAP_X`, `OVERLAP_Y`), a fill colour (`IMAGE_FILL_COLOR_BGR`), how many times it was halved (`IMAGE_CONCAT_FACTOR`) and the kind of picture (`IMAGE_FORMAT`): `JPEG`, `PNG` or `BMP24`. bioformats2raw also reads `JPEG2000` and `JPEGXR`.

**Index.** All numbers have 32 bits, low byte first.

| Offset | Meaning |
| --- | --- |
| 0 | Version, 5 characters |
| 5 | `SLIDE_ID`, 32 characters as bioformats2raw reads it |
| 37 | Place of the table for the levels |
| 41 | Place of the table for everything else |

The tables hold one number for each value of the text file, in the same order: the place of the first page of a list. A page begins with its number of entries and the place of the next page, 0 for the last. The first page is always empty.

| Entry of a level | Meaning |
| --- | --- |
| 1 | Number of the picture: row × `IMAGENUMBER_X` + column |
| 2 | Place in the data file |
| 3 | Length |
| 4 | Number of the data file |

Entries of other things have two numbers, mostly 0, before the last three.

**Levels.** Each level is half as large as the one before. Four pictures are made smaller and put together into one, without looking at the overlaps. The pictures keep the numbers of the finest level, so on level n only rows and columns that can be divided by 2ⁿ are there.

**Data files** begin with a version of 5 characters, `SLIDE_ID`, the number of the file as 3 characters and 256 unused bytes. The pictures follow; only the index tells where they are.

**List of places.** Nine bytes for each photo, row after row: a flag, x and y in pixels of the finest level, each with 32 bits and a sign. Slides without the list are laid out from the size of the pictures and the overlap.

**Fluorescence.** `SLIDE_TYPE` is `SLIDE_TYPE_FLUORESCENCE`. Up to three channels share one picture. bioformats2raw takes them in the order blue, green, red, except in JPEG 2000 pictures with two channels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [OpenSlide: MIRAX format](https://openslide.org/formats/mirax/)
- [OpenSlide's reader](https://github.com/openslide/openslide/blob/d2236a83cd4bffcab49cc0b8a95b5e4597656a93/src/openslide-vendor-mirax.c)
- [bioformats2raw: MiraxReader.java](https://github.com/glencoesoftware/bioformats2raw/blob/8494bfff993d860ef2d1c7f9782e270765da9c21/src/main/java/com/glencoesoftware/bioformats2raw/MiraxReader.java)
- SlideViewer and MRXS: [3DHISTECH, software downloads](https://partners.3dhistech.com/software-downloads/)

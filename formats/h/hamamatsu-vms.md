---
id: hamamatsu-vms
name: "Hamamatsu VMS and VMU"
also_known_as: ["Hamamatsu VMU", "Hamamatsu NGR", "Uncompressed Virtual Microscope Specimen"]
kinds: ["scientific or geospatial", "raster"]
extensions: ["vms", "vmu"]
mime_types: []
platforms: []
developers: ["Hamamatsu"]
first_released: "~2003"
date_basis: "estimate: no source names the year"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Hamamatsu VMS and VMU

Two formats of Hamamatsu's slide scanners. The `.vms` or `.vmu` file is a text file that lists the pictures of the slide: JPEG files in VMS, unpacked files with 12-bit colours in VMU.

## How to recognise it

Extension `.vms`, or `.vmu`. The text has a section `[Virtual Microscope Specimen]` or `[Uncompressed Virtual Microscope Specimen]`.

## Versions and variants

| Kind | Pictures | Source |
|---|---|---|
| VMS | JPEG | OpenSlide |
| VMU | NGR, a plain format | OpenSlide |

## What opens it

| Program | What it does |
|---|---|
| OpenSlide | reads both kinds |
| Bio-Formats (Java) | reads the JPEG kind |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenSlide: Hamamatsu format](https://openslide.org/formats/hamamatsu/): all known keys of the text file.
- [OpenSlide's reader](https://github.com/openslide/openslide/blob/d2236a83cd4bffcab49cc0b8a95b5e4597656a93/src/openslide-vendor-hamamatsu.c): both kinds, with the header of the NGR files.

## Samples

- The [page of Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/hamamatsu-vms.html) names public samples at <https://downloads.openmicroscopy.org/images/Hamamatsu-VMS/>. That server did not answer on 28 December 2026, so the files were not seen

## Original software

Not found. The slide scanner writes the files. The titles of archive.org were searched for "Hamamatsu" together with "NDP" and "NanoZoomer".

## Related formats

- [Hamamatsu NDPI](../h/hamamatsu-ndpi.md): by the same makers

## Technical specification

From OpenSlide.

**Text file.** A Windows settings file with lines `Key=value`. The keys are in the section `[Virtual Microscope Specimen]` for VMS and `[Uncompressed Virtual Microscope Specimen]` for VMU.

| Key | Meaning |
| --- | --- |
| `ImageFile`, `ImageFile(x,y)`, `ImageFile(z,x,y)` | Names of the picture files: column `x`, row `y`, plane of focus `z`. The first form is the file at 0, 0 |
| `NoJpegColumns`, `NoJpegRows` | VMS: number of JPEG files across and down |
| `NoLayers` | Number of layers; OpenSlide takes only 1 |
| `MapFile` | A smaller version of the whole picture |
| `MapScale` | VMU: how many times smaller it is |
| `MacroImage` | Photo of the whole slide |
| `OptimisationFile` | VMS: places in the JPEG files where reading can start |
| `SourceLens` | Magnification of the lens |
| `PixelWidth`, `PixelHeight` | VMU: size in pixels |
| `BitsPerPixel`, `PixelOrder` | VMU: `36` and `RGB` |
| `PhysicalWidth`, `PhysicalHeight` | Size of the picture in nanometres; with `Macro` in the name, of the photo |
| `XOffsetFromSlideCentre`, `YOffsetFromSlideCentre` | From the centre of the slide to the centre of the picture, in nanometres |

The meaning of the others, such as `AuthCode` and `LayerSpacing`, isn't known.

**JPEG files of VMS.** Each is at most 65,535 pixels wide and high. Restart markers in regular distances let a program begin in the middle. The file named by `OptimisationFile` gives only those at the start of a row of blocks, and seems to end too early, so OpenSlide looks for the others itself.

**NGR files of VMU.** Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | `GN` |
| 2 | 2 | not known |
| 4 | 4 | Width |
| 8 | 4 | Height |
| 12 | 4 | Width of a column |
| 16 | 8 | not known |
| 24 | 4 | Place of the pixels in the file |

The picture is cut into upright columns of the given width; the width of the picture has to be a multiple of it. The columns are stored one after the other from the left, each with all its rows from top to bottom. A pixel is three 16-bit numbers, red, green and blue, of which 12 bits are used. Nothing is packed.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [OpenSlide's reader](https://github.com/openslide/openslide/blob/d2236a83cd4bffcab49cc0b8a95b5e4597656a93/src/openslide-vendor-hamamatsu.c)
- [OpenSlide: Hamamatsu format](https://openslide.org/formats/hamamatsu/)
- [Bio-Formats: HamamatsuVMSReader.java](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/HamamatsuVMSReader.java)

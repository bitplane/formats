---
id: zeiss-axio-csm-lms
name: "Zeiss Axio CSM 700 LMS"
also_known_as: ["LMS", "LMSFLE"]
kinds: ["scientific or geospatial", "raster"]
extensions: ["lms"]
mime_types: []
platforms: ["Windows"]
developers: ["Carl Zeiss"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Zeiss Axio CSM 700 LMS

Files of the Axio CSM 700, a confocal microscope by Zeiss for looking at surfaces. Each has a colour photograph and a stack of grey pictures at different heights. It has nothing to do with Zeiss' far more common LSM format, although the endings look alike.

## How to recognise it

The text `LMSFLE` is within the first 16 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | reads the photograph and the stack |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats, `ZeissLMSReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/ZeissLMSReader.java): the search for the pictures and their fixed size
- [Bio-Formats, Zeiss Axio CSM](https://bio-formats.readthedocs.io/en/latest/formats/zeiss-axio-csm.html): the ending, the microscope, and the warning about LSM; the authors have one example

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Axio CSM", "Zeiss LSM" and "AxioVision".

## Related formats

None known.

## Technical specification

Numbers are low byte first.

| Where | Content |
|---|---|
| first 16 bytes | contain `LMSFLE` |
| 18 | magnification of the lens, 32 bits |
| first `BM6` | colour photograph: 54 bytes of header including these letters, then 1280 × 1024 pixels of three bytes |
| second `BM6` | stack: 54 bytes of header, a table of 256 colours of four bytes, then the pictures |

Each picture of the stack is 1280 × 1024 pixels of 16 bits, not packed. They follow each other to the end of the file, so their number is the rest of the file divided by 2,621,440.

The size isn't read from the file: the reader takes it from the data sheet of the microscope.

## Open questions and notes

- The two pictures look like whole Windows bitmaps. `BM` is the signature of a BMP file, and its next byte is the lowest byte of the file size; for a 54-byte header with 1280 × 1024 × 3 bytes, and for one with a table of 1,024 bytes and 1280 × 1024 × 2 bytes, that byte is hexadecimal 36, the character `6`. This is our own calculation, not a statement of the source. If it is right, the width and height are in the BMP header, the colours are stored blue first and the lowest row comes first. Bio-Formats doesn't turn either around.

## Sources

- Date: no source
- [Bio-Formats, `ZeissLMSReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/ZeissLMSReader.java)
- [Bio-Formats, Zeiss Axio CSM](https://bio-formats.readthedocs.io/en/latest/formats/zeiss-axio-csm.html)

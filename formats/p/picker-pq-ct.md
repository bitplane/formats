---
id: picker-pq-ct
name: "Picker PQ CT image"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Picker International"]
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
needs: ["date", "samples", "documentation", "second reader"]
---

# Picker PQ CT image

This is the picture file of Picker's PQ series of CT scanners. The header is a small data base: a table of field names, then the values as text.

## How to recognise it

- The text `<<< Resynch field >>>` near the start of the file.
- After it, lines such as `dbrec recsz: 32 nrecs: 193` and `rdb recsz: 64 nrecs: 25`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [dicom3tools](http://www.dclunie.com/dicom3tools.html) | Turns the files into DICOM |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pqhdrc.h](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/pq/pqhdrc.h) and [pqhdrc.cc](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/pq/pqhdrc.cc), dicom3tools' reader
- [Medical Image Format FAQ, part 3](http://www.dclunie.com/medical-image-faq/html/part3.html), a short note by the same author, David Clunie

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DICOM](../d/dicom.md): what the files are turned into

## Technical specification

Numbers have their most significant byte first. The parts follow each other:

- The line `<<< Resynch field >>>`.
- Lines of text that give the size and number of records of the two tables, then a line with `=data_offset`, `=actual`, `=magic_#_data_dict` and `=#_sdr_flds`, each after its number.
- The table of fields (`dbrec`), 32 bytes for each field: name (8 characters), offset of the value (2 bytes), length of the value (2 bytes), 4 bytes not known, type (2 bytes), rest unused. Types: 0 text, 1 integer, 2 date, 3 time, 4 file, 5 flag, 6 floating point.
- The values (`rdb`), all as text.
- The pixels. They start at the end of the tables plus the difference between `data_offset` and `actual`.

Some field names: `PATNAM` patient name, `PATID` patient number, `RCNMTRX` rows and columns, `SCNKV` kilovolts, `SCNMA` milliamperes, `SCNTHKM` slice thickness, `POSHF` head or feet first, `PILTYPE` kind of overview picture.

Pixels are 12 bits in 16-bit words, first pixel at the top left. Slices have 512 by 512 pixels, overview pictures 1024 by 1024.

## Open questions and notes

- dicom3tools' code reads the high byte of a pixel first, though a comment in it says "little endian". This page follows the code.
- The FAQ's author had heard of packed files, but not how they are packed. The program doesn't read them.
- No second reader was found.

## Sources

- Date: no source
- [pqhdrc.h](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/pq/pqhdrc.h)
- [pqhdrc.cc](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/pq/pqhdrc.cc)
- [Medical Image Format FAQ, part 3](http://www.dclunie.com/medical-image-faq/html/part3.html)

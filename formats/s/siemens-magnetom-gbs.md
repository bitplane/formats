---
id: siemens-magnetom-gbs
name: "Siemens Magnetom GBS MR image"
also_known_as: ["Magnetom GBS II"]
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Siemens"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "documentation", "second reader", "software that opens it"]
---

# Siemens Magnetom GBS MR image

This is the native picture file of the Siemens Magnetom GBS and GBS II, two MR scanners. A short table at the start says where each part of the file is.

## How to recognise it

- The first three 16-bit numbers are 9, 2 and 512, least significant byte first.

## Versions and variants

None recorded.

## What opens it

No program for current systems was found.

## Documentation

- [Medical Image Format FAQ, part 4](http://www.dclunie.com/medical-image-faq/html/part4.html), the headers field by field, by David Clunie

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Siemens Magnetom Vision MR image](../s/siemens-magnetom-vision.md): a later scanner with a different file
- [Siemens Somatom DR CT image](../s/siemens-somatom-dr.md): a CT scanner that also keeps the film text

## Technical specification

Integers have their least significant byte first; floating point numbers are in the VAX's F form. The file is a row of records of 512 bytes, counted from 1.

| Offset | Content |
| --- | --- |
| 0 | Number of entries in this table (9) |
| 2 | Length of an entry (2) |
| 4 | Bytes in a record (512) |
| 20, 22 | First record and length of the installation header (usually 2 and 1) |
| 24, 26 | The same for the measurement header (3 and 2) |
| 28, 30 | The same for the film text (5 and 2) |
| 32, 34 | The same for the pixels (9 and 256) |

So the pixels usually start at byte 4096: 256 rows of 256 pixels, 16 bits each. The film text is an exact copy of what is written on the film, 24 rows of 40 characters. The image header, in the same record as this table, holds the number of rows and columns, the size and view, and an archive code: 10 or 12 for 128 by 128 pixels, 20 or 22 for 256 by 256, 50 or 52 for 512 by 512. The second number of each pair means that the pixels are compressed.

## Open questions and notes

- The FAQ gives 133,120 bytes as the size of the file, but 4096 bytes of header and 131,072 bytes of pixels make 135,168. Which number is wrong isn't known.
- The compression isn't described, and the FAQ's author never tried it.
- No second reader was found.

## Sources

- Date: no source
- [Medical Image Format FAQ, part 4](http://www.dclunie.com/medical-image-faq/html/part4.html)

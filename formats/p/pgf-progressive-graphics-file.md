---
id: pgf-progressive-graphics-file
name: "PGF (Progressive Graphics File)"
also_known_as: []
kinds: ["raster"]
extensions: ["pgf"]
mime_types: ["image/x-pgf"]
platforms: []
developers: ["Christoph Stamm, xeraina"]
first_released: "<=2006"
date_basis: "sourced"
registry_ids:
  just_solve: "PGF (Progressive Graphics File)"
  pronom: ["fmt/1128"]
  wikidata: []
  loc: []
  dexvert: ["progressiveGraphicsFile"]
opened_by: "open tool"
status: researched
needs: []
---

# PGF (Progressive Graphics File)

PGF (Progressive Graphics File) is a raster image file format that uses [wavelet compression](https://fileformats.archiveteam.org/wiki/wavelet_compression).

## How to recognise it

Files being with ASCII characters "`PGF`".

Names other tools give it: `Progressive Graphics image data`.

## Versions and variants

| Codec version | What changed | Source |
|---|---|---|
| 2 | changed header | [`PGFtypes.h`](https://github.com/KDE/digikam/blob/33d0457e20adda97c003f3dee652a1749406ff9f/core/libs/pgfutils/libpgf/PGFtypes.h) in digiKam's copy of libPGF |
| 4 | 32-bit values, for up to 31 bits per sample | same |
| 5 | parts of a picture can be decoded alone | same |
| 6 | header length stored in 32 bits | same |
| 7 | fuller version number in the header; new form for 1-bit pictures | same |

Each version still reads the older ones. PRONOM: [fmt/1128](https://pronom.nationalarchives.gov.uk/fmt/1128), Progressive Graphics File.

## What opens it

| Program | What it does |
|---|---|
| libPGF | reads and writes; the maker's own library, with a command-line tool |
| digiKam | carries a copy of libPGF in its source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

### More links

- [libPGF.org](http://www.libpgf.org/)
- [Wikipedia article](https://en.wikipedia.org/wiki/Progressive_Graphics_File)

## Samples

- [dexvert samples: progressiveGraphicsFile](https://sembiance.com/fileFormatSamples/image/progressiveGraphicsFile/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Wavelet compression in four steps: the colours are converted, a wavelet transform splits the picture into levels of detail, the values are rounded if some loss is allowed, and the bits are run-length coded from the most important down. The coarse levels come first, so a small preview needs only the start of the file. Grey, indexed, RGB, Lab and CMYK pictures are supported, with or without loss.

What the ArchiveTeam wiki says:

### Format

PGF files (version 6, at least) begin with a 24-byte fixed header. Low byte first:

| Offset | Size | Field |
| ---: | ---: | --- |
| 0 | 3 | `PGF` |
| 3 | 1 | version and flags |
| 4 | 4 | size of the rest of the header: 16 bytes, colour table and user data |
| 8 | 4 + 4 | width, height |
| 16 | 1 | number of levels |
| 17 | 1 | quality: 0 without loss, higher is worse |
| 18 | 1 | bits per pixel |
| 19 | 1 | number of channels |
| 20 | 1 | kind of colours, with the same numbers as in Photoshop |
| 21 | 1 | used bits per channel |
| 22 | 2 | version number, from version 7 on |

Indexed pictures then have a table of 256 colours, 4 bytes each.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PGF_(Progressive_Graphics_File)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PGF_(Progressive_Graphics_File)), CC0
- <https://www.libpgf.org/>
- <https://en.wikipedia.org/wiki/Progressive_Graphics_File>
- <https://github.com/KDE/digikam/blob/33d0457e20adda97c003f3dee652a1749406ff9f/core/libs/pgfutils/libpgf/PGFtypes.h>

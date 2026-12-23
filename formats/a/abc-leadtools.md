---
id: abc-leadtools
name: "ABC (LEADTOOLS)"
also_known_as: ["Advanced Bitonal Compression"]
kinds: ["raster"]
extensions: ["abc"]
mime_types: []
platforms: []
developers: ["LEAD Technologies"]
first_released: "~1997"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ABC (LEADTOOLS)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# ABC (LEADTOOLS)

A closed format for black-and-white scanned pages from LEAD Technologies, who sell the LEADTOOLS programming library. The maker says files are 4 to 5 times smaller than with CCITT Group 4.

## How to recognise it

Files header begin with ascii "`ABC1`"

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| LEADTOOLS SDK (commercial) | reads and writes ABC files, and ABC-compressed TIFF of one or more pages |

No open reader was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [ABC Format Definition](https://www.leadtools.com/help/leadtools/v20/dh/to/file-format-abc.html)
- [LEADTools list of supported formats](https://www.leadtools.com/help/sdk/v20/dh/to/file-format-reference-platform-and-extension-support.html)

## Samples

None recorded yet.

## Original software

- LEADTOOLS SDK; Windows; sold; the format owner's own
- Where: LEADTOOLS demos of 1993 and 1994 on archive.org; whether they include ABC was not checked

## Related formats

- [TIFF](../t/tiff.md): can hold ABC data, written by LEADTOOLS

## Technical specification

No specification has been published. LEAD's help says the compression works on 1-bit pictures and can be lossless or lossy, the lossy form being set by a quality number, and that the same data can be stored in a TIFF file.

## Open questions and notes

- Other work: PNGCrushCS open issue #562 (LEADTOOLS ABC (Advanced Bitonal Compression))

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ABC_(LEADTOOLS)), CC0
- <https://www.leadtools.com/help/leadtools/v20/dh/to/file-format-abc.html>
- <https://archive.org/details/LEADTOOL_ZIP>

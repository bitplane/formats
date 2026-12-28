---
id: hamamatsu-his
name: "Hamamatsu HIS"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["his"]
mime_types: []
platforms: ["Windows"]
developers: ["Hamamatsu"]
first_released: "~1995"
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

# Hamamatsu HIS

An image format of programs by Hamamatsu for scientific cameras. A file can hold a series of pictures.

## How to recognise it

Extension `.his`. Files begin with `IM` (Bio-Formats).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java) | reads the pixels |
| Image SXM (Macintosh) | reads, according to Bio-Formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Hamamatsu HIS](https://bio-formats.readthedocs.io/en/stable/formats/hamamatsu-his.html): rates the available information as fair

## Samples

None recorded yet.

## Original software

No copy of HPD-TA was found; the titles of archive.org were searched for "Hamamatsu" together with the names of its programs. The [data sheet of HPD-TA](https://www.hamamatsu.com/resources/pdf/sys/SHSS0020E_HPD_TA.pdf) says that it runs on Windows and keeps series of pictures in a "HIS container".

- [TOKUSTREAK](https://www.hamamatsu.com/eu/en/support/service-and-support/software/tokustreak.html): Hamamatsu's newer program for streak cameras; its page leads to a form for the download. Whether it reads these files is not said there

## Related formats

None recorded yet.

## Technical specification

From Bio-Formats: little-endian. Each picture has a 64-byte header: `IM`, the length of a comment, width, height, and the type of the pixels. The number of pictures is at offset 14. The comment and the pixels follow.

## Open questions and notes

None recorded yet.

## Sources

- [Bio-Formats: HISReader.java](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/HISReader.java)
- [Bio-Formats: Hamamatsu HIS](https://bio-formats.readthedocs.io/en/stable/formats/hamamatsu-his.html)
- [Data sheet of HPD-TA](https://www.hamamatsu.com/resources/pdf/sys/SHSS0020E_HPD_TA.pdf)

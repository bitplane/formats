---
id: cmu-window-manager-bitmap
name: "CMU Window Manager bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["cmu"]
mime_types: []
platforms: []
developers: []
first_released: "~1983"
date_basis: "estimate, with a sourced limit of >=1982"
registry_ids:
  just_solve: "CMU Window Manager bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# CMU Window Manager bitmap

CMU Window Manager bitmap (possibly also known as ITC bitmap) is an uncompressed bi-level raster image file format. It was apparently used by old versions of the Andrew Toolkit.

## How to recognise it

The standard filename extension is unknown, but .cmu is sometimes used.

Files begin with signature bytes `F1 00 40 BB`, or `BB 40 00 F1`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| netpbm cmuwmtopbm | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): cmuwmtopbm, pbmtocmuwm
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- <ftp://ftp.andrew.cmu.edu/pub/AUIS/auis-6.3/atk/raster/lib/> → oldrf.c

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CMU Andrew Toolkit image](../c/cmu-andrew-toolkit-image.md)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

There are evidently several varieties of the format, which differ in the size of the header, and the [byte order](https://fileformats.archiveteam.org/wiki/Endianness) of the header fields.

According to Netpbm, files have a 14-byte header containing a signature, width, height, and depth (which is always 1). The signature begins with the `F1` byte, and the header fields use big-endian byte order.

The [file command](https://fileformats.archiveteam.org/wiki/file_command) thinks that the header is at least 16 bytes (depth being 4 bytes instead of 2), the byte order is little-endian, and the signature still begins with `F1`.

The ATK 6.3 source code implies that the header can be 14 or 16 bytes, and that the byte order is indicated by the signature.

(Yes, we know that all of these things cannot be true at the same time.)

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Andrew_Project>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CMU_Window_Manager_bitmap), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 82

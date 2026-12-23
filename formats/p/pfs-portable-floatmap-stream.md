---
id: pfs-portable-floatmap-stream
name: "PFS (Portable Floatmap Stream)"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: ["Rafał Mantiuk, Grzegorz Krawczyk"]
first_released: "2003"
date_basis: "sourced"
registry_ids:
  just_solve: "PFS (Portable Floatmap Stream)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# PFS (Portable Floatmap Stream)

PFS is a raster image file format associated with the pfstools software. It supports high dynamic range images. It is an uncompressed format, primarily intended for temporary files and datastreams.

It was originally going to be named PFM (Portable FloatMap), but was named PFS (Portable Floatmap Stream) instead, due to a conflict.

It is not related to [PFM (Portable Float Map)](../p/pfm-portable-float-map.md), or to [ART (PFS: First Publisher)](../a/art-pfs-first-publisher.md).

## How to recognise it

The .pfs filename extension seems logical, but we haven't found any evidence of its use.

Files begin with bytes `'P' 'F' 'S' '1' 0x0A`.

## Versions and variants

| Specification | Date | What changed | Source |
|---|---|---|---|
| 1.0 | 15 December 2004 | first edition | [specification](http://pfstools.sourceforge.net/papers/pfs_format_spec.pdf) |
| 1.1 | 14 February 2005 | no colon in tag names | same |
| 1.3 | 16 August 2006 | registered channel names, byte order | same |
| 1.5 | 6 August 2007 | longest strings and largest values | same |
| 1.6 | 3 October 2008 | `BITDEPTH` tag | same |

The document dated 14 October 2008 still calls itself 1.5 on its front page.

## What opens it

| Program | What it does |
|---|---|
| pfstools | reads and writes; the format's own tools |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Specification of the PFS File Format, version 1.5](http://pfstools.sourceforge.net/papers/pfs_format_spec.pdf)
- [Specification of the PFS File Format, version 1.4](http://www.mpi-inf.mpg.de/resources/pfstools/pfs_format_spec.pdf)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PFM](../p/pfm-portable-float-map.md): a different format with almost the same name

## Technical specification

A stream of one or more frames. Each frame has a text header with the size, number of channels and tags, ending with `ENDH`, and then one block of 32-bit little-endian floating-point numbers per channel, starting at the top left. Colour is stored as X, Y and Z of the CIE system. Depth and transparency channels are also defined. Nothing is compressed.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PFS_(Portable_Floatmap_Stream)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PFS_(Portable_Floatmap_Stream)), CC0
- <https://pfstools.sourceforge.net/>

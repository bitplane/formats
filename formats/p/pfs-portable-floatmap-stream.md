---
id: pfs-portable-floatmap-stream
name: "PFS (Portable Floatmap Stream)"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "2003"
date_basis: "sourced"
registry_ids:
  just_solve: "PFS (Portable Floatmap Stream)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "samples"]
---

# PFS (Portable Floatmap Stream)

PFS is a raster image file format associated with the pfstools software. It supports high dynamic range images. It is an uncompressed format, primarily intended for temporary files and datastreams.

It was originally going to be named PFM (Portable FloatMap), but was named PFS (Portable Floatmap Stream) instead, due to a conflict.

It is not related to [PFM (Portable Float Map)](../p/pfm-portable-float-map.md), or to [ART (PFS: First Publisher)](../a/art-pfs-first-publisher.md).

## How to recognise it

The .pfs filename extension seems logical, but we haven't found any evidence of its use.

Files begin with bytes `'P' 'F' 'S' '1' 0x0A`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| pfstools | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [pfstools](http://pfstools.sourceforge.net/index.html)

## Documentation

- [Specification of the PFS File Format, version 1.5](http://pfstools.sourceforge.net/papers/pfs_format_spec.pdf)
- [Specification of the PFS File Format, version 1.4](http://www.mpi-inf.mpg.de/resources/pfstools/pfs_format_spec.pdf)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PFS_(Portable_Floatmap_Stream)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PFS_(Portable_Floatmap_Stream)), CC0
- <https://pfstools.sourceforge.net/>

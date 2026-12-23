---
id: impacj
name: "IMPACJ"
also_known_as: []
kinds: ["raster"]
extensions: ["imj"]
mime_types: []
platforms: ["Windows"]
developers: ["Pegasus Imaging"]
first_released: "~1993"
date_basis: "sourced"
registry_ids:
  just_solve: "IMPACJ"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# IMPACJ

IMPACJ is an image compression algorithm and format developed by Pegasus Imaging Corporation. It uses [DCT compression](https://fileformats.archiveteam.org/wiki/DCT_compression). It is used in a [TIFF](../t/tiff.md)-based .imj file format.

## How to recognise it

Extension `.imj`. A [TIFF](../t/tiff.md) file with compression number 103 (ArchiveTeam wiki).

## Versions and variants

None were found.

## What opens it

No open reader was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

| Program | What it does |
|---|---|
| IMJ File Viewer, PICPress (Windows 3.1) | original programs, as demos |

## Documentation

None found yet.

## Samples

- Samples are usually included with the demo software.
- <http://cd.textfiles.com/ultimatews/WIN/PRO245/> → *.IMJ
- [TOONSV11.ZIP](http://cd.textfiles.com/psl/pslv3nv08/WIN/UT_SYSTM/TOONSV11.ZIP) → *.IMJ

## Original software

(generally for Windows 3.1)

- IMJ File Viewer v1.10 Demo: [Pegasus 4.0](https://archive.org/details/Pegasus4.0Starcom1994) → PEGASUS/W_GRAFIK/IMPACJ11.ZIP
- PICPress 1.12 Demo: [Pegasus 5.0](https://archive.org/details/pegasus_5) → CD1 → PEGASUS/W_GRAFIK/IMPAC111.ZIP
- PICView v1.14 Demo: [Utility 95 Collection](https://archive.org/details/cdrom-utility-95-collection-1) → VIEWERS/IMJVUE.ZIP
- PICView v1.14: Some of the files in [Super Bundle Disc 3](https://archive.org/details/super-bundle-disc-3) → CNVRTRS/

## Related formats

- [Pegasus PIC](../p/pegasus-pic.md) and [Pegasus PIC2](../p/pegasus-pic2.md): by the same makers

## Technical specification

What the ArchiveTeam wiki says:

### Format details

IMJ files are observed to use TIFF compression method identifier 103.

## Open questions and notes

Whether other programs that read TIFF can open the picture depends on this packing. No open reader for it was found.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/IMPACJ>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IMPACJ), CC0
- <https://archive.org/details/Pegasus4.0Starcom1994>
- <https://www.accusoft.com/?p=499>

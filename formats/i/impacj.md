---
id: impacj
name: "IMPACJ"
also_known_as: []
kinds: ["raster"]
extensions: ["imj"]
mime_types: []
platforms: []
developers: []
first_released: "~1993"
date_basis: "sourced"
registry_ids:
  just_solve: "IMPACJ"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# IMPACJ

IMPACJ is an image compression algorithm and format developed by Pegasus Imaging Corporation. It uses [DCT compression](https://fileformats.archiveteam.org/wiki/DCT_compression). It is used in a [TIFF](../t/tiff.md)-based .imj file format.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| IMJ File Viewer 1.10 and PICPress 1.12 demos (Windows 3.1) | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

(generally for Windows 3.1)

- IMJ File Viewer v1.10 Demo: [Pegasus 4.0](https://archive.org/details/Pegasus4.0Starcom1994) → PEGASUS/W_GRAFIK/IMPACJ11.ZIP
- PICPress 1.12 Demo: [Pegasus 5.0](https://archive.org/details/pegasus_5) → CD1 → PEGASUS/W_GRAFIK/IMPAC111.ZIP
- PICView v1.14 Demo: [Utility 95 Collection](https://archive.org/details/cdrom-utility-95-collection-1) → VIEWERS/IMJVUE.ZIP
- PICView v1.14: Some of the files in [Super Bundle Disc 3](https://archive.org/details/super-bundle-disc-3) → CNVRTRS/

## Documentation

None found yet.

## Samples

- Samples are usually included with the demo software.
- <http://cd.textfiles.com/ultimatews/WIN/PRO245/> → *.IMJ
- [TOONSV11.ZIP](http://cd.textfiles.com/psl/pslv3nv08/WIN/UT_SYSTM/TOONSV11.ZIP) → *.IMJ

## Original software

- IMJ File Viewer 1.10 and PICPress 1.12; Windows 16-bit; demo; the format owner's own
- Where: 
- Best starting point available: only a viewer or converter
- Remark: whether the PICPress demo saves is not stated

## Related formats

- Compression: Pegasus PIC and PIC2 (same company)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

IMJ files are observed to use TIFF compression method identifier 103.

## Open questions and notes

- TIFF container, compression 103, by Pegasus Imaging
- Accusoft still sells PICTools, whose "ePIC" uses its proprietary ELS entropy coder
- whether IMPACJ is the same coding is not shown

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/IMPACJ>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IMPACJ), CC0
- <https://archive.org/details/Pegasus4.0Starcom1994>
- <https://www.accusoft.com/?p=499>

---
id: img-hdr
name: "IMG/HDR"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["img", "hdr"]
mime_types: []
platforms: []
developers: ["Mayo Clinic"]
first_released: "~1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "IMG/HDR"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# IMG/HDR

The Analyze 7.5 format holds pictures of the brain and other scans in three dimensions. It has two files, `.hdr` with the description and `.img` with the numbers. It comes from the Mayo Clinic in the USA. [NIfTI](../n/nifti-1.md) is based on it.

## How to recognise it

The `.hdr` file begins with the number 348 (4 bytes, in either byte order).

## Versions and variants

The program SPM uses a changed form (Wikipedia). See also [Analyze AVW](../a/analyze-avw.md), the later format.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java) | reads the pixels |
| [NiBabel](https://github.com/nipy/nibabel) (Python) | reads and writes |
| [SPM](http://www.fil.ion.ucl.ac.uk/spm/) (Matlab) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The Analyze 7.5 File Format](http://www.analyzedirect.com/support/11.0Documents/AD-AnalyzeImage75-File-Format.pdf)

### More links


- [How programs use the Analyze header](https://nifti.nimh.nih.gov/nifti-1/): notes by the makers of NIfTI

## Samples

None recorded yet.

## Original software

- Analyze, by the Mayo Clinic

## Related formats

None recorded yet.

## Technical specification

From Bio-Formats: a 348-byte header with the number of dimensions, the size of each, the kind of number and the bits per pixel. The `.img` file has only the numbers.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IMG/HDR), CC0
- [Bio-Formats: AnalyzeReader.java](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/AnalyzeReader.java)
- [Wikipedia: Analyze](https://en.wikipedia.org/wiki/Analyze_(imaging_software))
- [NIfTI-1](https://nifti.nimh.nih.gov/nifti-1/)
- [NiBabel](https://nipy.org/nibabel/)

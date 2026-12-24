---
id: metamorph-stack
name: "MetaMorph Stack"
also_known_as: ["STK"]
kinds: ["scientific or geospatial"]
extensions: ["stk"]
mime_types: []
platforms: []
developers: ["Molecular Devices"]
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "MetaMorph Stack"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "versions", "samples"]
---

# MetaMorph Stack

A series of microscope pictures from MetaMorph, a program by Molecular Devices. It is a [TIFF](../t/tiff.md) file that hides all pictures but the first from normal TIFF readers.

## How to recognise it

Begins like a TIFF file, and has the private tags 33628 to 33631. The extension is `.stk`. Text files that end in `.nd` or `.scan` can tie several stacks together.

Names other tools give it: `MetaMorph Stack`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| MetaMorph | the original program |
| [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/metamorph-stack-stk.html) (Java) | reads whole stacks, with `.nd` and `.scan` files |
| [tifffile](https://github.com/cgohlke/tifffile) (Python) | reads whole stacks and their extra data |
| Pillow, ImageMagick, image-rs | open it as TIFF, which gives the first picture only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The maker's description is not public any more: the links on the ArchiveTeam wiki are dead, and the Bio-Formats team has it but may not pass it on.

- [Bio-Formats: MetaMorph Stack](https://bio-formats.readthedocs.io/en/stable/formats/metamorph-stack-stk.html), with a link to sample files

## Samples

- <ftp://ftp.meta.moleculardevices.com/support/stack/> → [smstk.zip](ftp://ftp.meta.moleculardevices.com/support/stack/smstk.zip), etc.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): the container

## Technical specification

From the sources of Bio-Formats and tifffile.

| Tag | Name | Meaning |
|---|---|---|
| 33628 | UIC1 | settings and names |
| 33629 | UIC2 | one entry for each picture, with distance and times. The number of entries is the number of pictures |
| 33630 | UIC3 | wavelengths |
| 33631 | UIC4 | more data for each picture |

The pictures follow one another after the first, all with the same size, and the TIFF directory describes only the first.

## Open questions and notes

- The Bio-Formats team has descriptions from 2005 and 2006, but no first date was found.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MetaMorph_Stack), CC0
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- <https://bio-formats.readthedocs.io/en/stable/formats/metamorph-stack-stk.html>
- [Bio-Formats: `MetamorphReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/MetamorphReader.java)
- [tifffile](https://github.com/cgohlke/tifffile/blob/dd50937018a11e07a42a8ed966932153947eb9bd/tifffile/tifffile.py)

---
id: cpa-prism
name: "CPA (PRISM)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["cpa"]
mime_types: []
platforms: []
developers: ["Cyril Cavadore"]
first_released: "~2000"
date_basis: "estimate, with a sourced limit of <=2000"
registry_ids:
  just_solve: "CPA (PRISM)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# CPA (PRISM)

Astronomy pictures from PRISM, a program by Cyril Cavadore for telescopes and their cameras. The files are packed without losing anything.

## How to recognise it

Not found. The author's source code may tell, but it was not opened.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 4D | <=2000 | The version that the author's page describes | [CPA file handling](https://www.astrosurf.com/cavadore/Prism/Cpa_DLL/index.htm) |

## What opens it

| Program | What it does |
|---|---|
| CPA library by Cyril Cavadore (Delphi source) | decodes the picture: "This page provides source code, as open source"; covers version 4D files with Huffman coding |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [PRISM](http://www.prism-astro.com/fr/index.html)

## Documentation

- [CPA file handling](https://www.astrosurf.com/cavadore/Prism/Cpa_DLL/index.htm), by the author, with open source code in Delphi to read and write the files
- [Cyril Cavadore's home page](https://www.astrosurf.com/cavadore/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- FITS: another file format for astronomy, which the author compares it to. [Its tile packing](../r/rice-fpack-fits-tile-compression.md) has a page here

## Technical specification

From the author's page. A pixel can be a byte, a whole number from -32,768 to 32,767, a number with a decimal point or a complex number. A file can hold several layers.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Cyril Cavadore: CPA file handling](https://www.astrosurf.com/cavadore/Prism/Cpa_DLL/index.htm) (version 4D had not changed since 2000)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CPA_(PRISM)), CC0
- <http://www.astrosurf.com/cavadore/Prism/Cpa_DLL/index.htm>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 371

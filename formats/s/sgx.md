---
id: sgx
name: "SGX"
also_known_as: []
kinds: ["vector"]
extensions: ["svg", "sgx"]
mime_types: []
platforms: ["Amiga"]
developers: ["Andreas Kleinert"]
first_released: "1995"
date_basis: "sourced"
registry_ids:
  just_solve: "SGX"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["sgx"]
opened_by: "open tool"
status: researched
needs: []
---

# SGX

SGX (SGX Graphics File Format) is a raster graphics format associated with the SView line of Amiga graphics software (SuperView, SView, SViewNG, SViewII, SViewIV, SView5) developed by Andreas Kleinert. Older versions of the format are also known as SVG, or SuperView Graphics. It is not related to [Scalable Vector Graphics](../s/scalable-vector-graphics.md).

## How to recognise it

Files begin with an 18-byte signature: "`SVG Graphics File`" or "`SGX Graphics File`", followed by a NUL byte.

Names other tools give it: `SuperView Graphics bitmap`, `SGX Graphics bitmap`.

## Versions and variants

| Document | Date |
|---|---|
| SVG version 1 | 24 September 1995 |
| SVG version 1, draft | 3 January 1997 |
| SVG version 3, draft | 17 April 2007 |
| SGX 4.2 | 6 April 2009 |

The 2009 text calls the format outdated and names IFF-RGFX as the one to use.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | reads; dexvert notes that a file with LZ77 packing fails |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SGX-Specs.lha](http://aminet.net/package/docs/misc/SGX-Specs) → FormatSpecs: The SGX Graphics File Format, V4.2, 2009-04-06
- [SVG Version 3 draft, 2007-04-17](https://web.archive.org/web/20151028085724/http://ivop.free.fr/multimediawiki/svg-specs.txt) (archived copy)
- [SVG Version 1 draft, 1997-01-03](http://cd.textfiles.com/amigama/amigama199807/Datatypes/akSVG-Datatype/Docs/FormatSpecs)
- [SVG Version 1, 1995-09-24](http://cd.textfiles.com/amigaacs/amigaacs02/Utilities/Shareware/Workbench/DataTypes/akSVG/Docs/FormatSpecs.txt)

### More links

- [MultimediaWiki: SuperView Graphics](http://wiki.multimedia.cx/index.php?title=SuperView_Graphics)

## Samples

- [NUKE.SVG](http://cd.textfiles.com/amigaacs/amigaacs02/Utilities/Shareware/Workbench/DataTypes/akSVG/DemoPictures/NUKE.SVG)
- [dexvert samples: sgx](https://sembiance.com/fileFormatSamples/image/sgx/)

## Original software

The Amiga program SView5 writes the format. Look for it on [Aminet](https://aminet.net/), under `gfx/misc`.

## Related formats

- [IFF ILBM](../i/ilbm.md): the usual Amiga picture format

## Technical specification

High byte first. After the signature come a version, the start of the picture data, the position, width, height and depth, the Amiga screen mode, the bits in each plane, the number of planes and the bytes in a line. A table of 256 RGB colours starts at 70. The picture data is plain, or packed with XPK or PowerPacker, which its first letters show. Later versions add LZ77. From the 1995 and 1997 texts.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://cd.textfiles.com/amigaacs/amigaacs02/Utilities/Shareware/Workbench/DataTypes/akSVG/Docs/FormatSpecs.txt>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SGX), CC0
- [abydos' format list](http://snisurset.net/code/abydos/);
- [dexvert: `src/format/image/sgx.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/sgx.js)
- <http://cd.textfiles.com/amigama/amigama199807/Datatypes/akSVG-Datatype/Docs/FormatSpecs>
- <http://aminet.net/package/docs/misc/SGX-Specs>

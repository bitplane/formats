---
id: sgx
name: "SGX"
also_known_as: []
kinds: ["vector"]
extensions: ["svg", "sgx"]
mime_types: []
platforms: []
developers: []
first_released: "~1995"
date_basis: "estimate, with a sourced limit of <=1997"
registry_ids:
  just_solve: "SGX"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["sgx"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# SGX

SGX (SGX Graphics File Format) is a raster graphics format associated with the SView line of Amiga graphics software (SuperView, SView, SViewNG, SViewII, SViewIV, SView5) developed by Andreas Kleinert. Older versions of the format are also known as SVG, or SuperView Graphics. It is not related to [Scalable Vector Graphics](../s/scalable-vector-graphics.md).

## How to recognise it

Files begin with an 18-byte signature: "`SVG Graphics File`" or "`SGX Graphics File`", followed by a NUL byte.

Names other tools give it: `SuperView Graphics bitmap`, `SGX Graphics bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture: the list says yes; dexvert notes that a test file with LZ77 packing fails |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [SGX-Specs.lha](http://aminet.net/package/docs/misc/SGX-Specs) → FormatSpecs: The SGX Graphics File Format, V4.2, 2009-04-06
- [SVG Version 3 draft, 2007-04-17](http://ivop.free.fr/multimediawiki/svg-specs.txt)
- [SVG Version 1 draft, 1997-01-03](http://cd.textfiles.com/amigama/amigama199807/Datatypes/akSVG-Datatype/Docs/FormatSpecs)
- [SVG Version 1, 1995-09-24](http://cd.textfiles.com/amigaacs/amigaacs02/Utilities/Shareware/Workbench/DataTypes/akSVG/Docs/FormatSpecs.txt)

### More links

- [MultimediaWiki: SuperView Graphics](http://wiki.multimedia.cx/index.php?title=SuperView_Graphics)

## Samples

- [NUKE.SVG](http://cd.textfiles.com/amigaacs/amigaacs02/Utilities/Shareware/Workbench/DataTypes/akSVG/DemoPictures/NUKE.SVG)
- [dexvert samples: sgx](https://sembiance.com/fileFormatSamples/image/sgx/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/SGX>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SGX), CC0
- [abydos' format list](http://snisurset.net/code/abydos/);
- [dexvert: `src/format/image/sgx.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/sgx.js)

---
id: template-catalog
name: "Template Catalog (Spinnaker .TCT)"
also_known_as: []
kinds: ["raster"]
extensions: ["tct"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "~1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Template Catalog (Spinnaker .TCT)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Template Catalog (Spinnaker .TCT)

Template Catalog (.TCT) is a file format used by at least two Windows 3.x applications by Spinnaker: PFS:Publisher, and Brochures and Mailers. It evidently contains raster graphics thumbnail images, associated with [TM1](https://fileformats.archiveteam.org/wiki/TM1_(PFS:Publisher_Template)) files.

The format is similar to [Picture Catalog](../p/picture-catalog.md) format.

## How to recognise it

Files begin with ASCII "`CAT `", and have "`TPLTFORM`" at offset 8.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [deark](https://entropymine.com/deark/)

## Documentation

None found yet.

## Samples

- <https://discmaster.textfiles.com/browse/33975/PCPRO_1295.ISO/pfs/template.lib> → *.TCT
- <https://discmaster.textfiles.com/browse/29636/ibm0180-0189/ibm0189.tar/ibm0189/BMW-3.ZIP/CATALOG.LIB>
- <https://discmaster.textfiles.com/browse/30007/wbiz0230-0239/wbiz0239.tar/wbiz0239> → WPFSPUB*.ZIP (see WPFSPUB2.ZIP/TEMPLATE.PPK)
- [dexvert samples: templateCatalogSpinnaker](https://sembiance.com/fileFormatSamples/archive/templateCatalogSpinnaker/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Template_Catalog_(Spinnaker_.TCT)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Template_Catalog_(Spinnaker_.TCT)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)

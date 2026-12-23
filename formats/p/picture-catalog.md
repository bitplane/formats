---
id: picture-catalog
name: "Picture Catalog (Spinnaker .CAT)"
also_known_as: []
kinds: ["raster"]
extensions: ["cat"]
mime_types: []
platforms: ["Windows"]
developers: ["Spinnaker Software"]
first_released: "~1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Picture Catalog (Spinnaker .CAT)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Picture Catalog (Spinnaker .CAT)

Picture Catalog (.CAT) is a file format used by at least two Windows 3.x applications by Spinnaker: PFS:Publisher, and Brochures and Mailers. It contains thumbnail images, and other metadata.

It's plausible that the format is also used by the Spinnaker versions of PFS:First Publisher, but this hasn't been determined.

The format is Windows-centric, so it's probably not used by any of the DOS software in the "PFS" family. See also [ART (PFS: First Publisher)](../a/art-pfs-first-publisher.md).

See also [Template Catalog (Spinnaker .TCT)](../t/template-catalog.md), a similar format.

## How to recognise it

Files begin with ASCII "`CAT `", and have "`CLIPFORM`" at offset 8.

TrID, from 6 files, adds `CLIPINFO` at offset 20 and `PATH` at 54.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | takes out the thumbnails |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- <https://discmaster.textfiles.com/browse/33975/PCPRO_1295.ISO/pfs/art1.lib> → *.CAT
- <https://discmaster.textfiles.com/browse/30054/wbiz0700-0709/wbiz0704.tar/wbiz0704/BMW-3.ZIP/ARTCAT.LIB>
- <https://discmaster.textfiles.com/browse/30007/wbiz0230-0239/wbiz0239.tar/wbiz0239> → WPFSPUB*.ZIP (see WPFSPUB2.ZIP/ART.PPK)
- [dexvert samples: pictureCatalogSpinnaker](https://sembiance.com/fileFormatSamples/image/pictureCatalogSpinnaker/)

## Original software

None recorded yet.

## Related formats

- [Template Catalog](../t/template-catalog.md): a similar format from the same company

## Technical specification

A tree of tagged blocks, each with a four-letter name and a length, low byte first. The names include `CLIP`, `FORM`, `INFO` and `PATH`; the picture paths often end in `.PCX`.

What the ArchiveTeam wiki says:

### Format details

CAT appears to be derived from the [IFF](https://fileformats.archiveteam.org/wiki/IFF) "CAT" aggregate format, except that it uses little-endian byte order. The [FourCC](https://fileformats.archiveteam.org/wiki/FourCC)s remain in the same order as they would in IFF.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Picture_Catalog_(Spinnaker_.CAT)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Picture_Catalog_(Spinnaker_.CAT)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Spinnaker picture Catalog)

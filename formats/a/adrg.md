---
id: adrg
name: "ADRG"
also_known_as: ["ARC Digitized Raster Graphics"]
kinds: ["scientific or geospatial"]
extensions: ["gen", "thf", "img"]
mime_types: []
platforms: []
developers: ["Defense Mapping Agency", "National Geospatial-Intelligence Agency"]
first_released: "~1989"
date_basis: "sourced"
registry_ids:
  just_solve: "ADRG"
  pronom: []
  wikidata: []
  loc: ["fdd000282"]
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# ADRG

Scanned paper maps from the US military mapping agency, cut to a common world grid called ARC, with text files that describe them. It was meant for systems that display maps.

## How to recognise it

A dataset is a set of files: `.GEN` (general information), `.IMG` (the picture) and `.THF` (transmission header, which can list several pictures). They follow ISO 8211. No signature was looked for beyond that.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| MIL-A-89007 | 22 February 1990 | The specification | [Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000282.shtml) |
| Inactive | 1 December 1997 | Kept only for existing systems; new designs use [CADRG](../c/cadrg.md), specified in 1994 | [Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000282.shtml) |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads through the `.GEN` or `.THF` file; leaves out overviews, legends and insets, and the polar zones 9 and 18 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MIL-A-89007](https://web.archive.org/web/20161223092022/http://earth-info.nga.mil/publications/specs/printed/89007/89007_ADRG.pdf), scanned, archived copy; the original link is dead
- [Library of Congress: ADRG](https://www.loc.gov/preservation/digital/formats/fdd/fdd000282.shtml)

### More links

- [GISWiki: ARC Digitized Raster Graphics](http://giswiki.org/wiki/ARC_Digitized_Raster_Graphics)

## Samples

- <https://github.com/OSGeo/gdal/tree/trunk/autotest/gdrivers/data/USRP_PCB0>

## Original software

None recorded yet.

## Related formats

- [CADRG](../c/cadrg.md): the compressed format that replaced it
- ADRI (Arc Digitized Raster Image) is a related product of the Defense Mapping Agency that holds pictures instead of scanned maps. [CATALYST's help](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N130.html) describes a set of three files, for example `n32e049_ir.info` (the header, as text), `.ovr` (a small overview) and `.pan` (the full picture). There is one band, not compressed, on a grid of latitude and longitude. The help assumes the datum WGS84, because the header does not name one. No layout of the header was found. The Library of Congress names the specification [MIL-A-89027](https://www.loc.gov/preservation/digital/formats/fdd/fdd000298.shtml).

## Technical specification

From the Library of Congress and GDAL. Each file has a text description of its fields in the ISO 8211 form, followed by the data. The picture is stored one colour band after another.

## Open questions and notes

- `.gen` is also a design of the [Generations](../g/generations-gen-embroidery.md) embroidery program.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ADRG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ADRG), CC0
- [gdal: `doc/source/drivers/raster/adrg.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/adrg.rst)
- [Library of Congress: ADRG](https://www.loc.gov/preservation/digital/formats/fdd/fdd000282.shtml)

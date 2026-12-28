---
id: opencanvas-image
name: "openCanvas image (OCI)"
also_known_as: []
kinds: ["raster"]
extensions: ["oci"]
mime_types: []
platforms: ["Windows"]
developers: ["portalgraphics"]
first_released: "<=2007"
date_basis: "sourced limit: a user's list of the formats"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "specification", "reverse engineering", "date", "MIME type"]
---

# openCanvas image (OCI)

Paintings of openCanvas from version 2, with their layers. openCanvas is a Japanese paint program. The [event files](../o/opencanvas-event.md) of the same program hold each stroke of the pen, and this format holds only the finished picture.

## How to recognise it

TrID has a rule made from 9 files. They start with `OPIM0`, and `OTNL` stands at offset 56. The strings `OBEV`, `OBIM`, `OLYR` and `OMSK` are also in them.

## Versions and variants

Version 1 of the program used [WPB](../w/wpb-opencanvas.md).

## What opens it

| Program | What it does |
|---|---|
| openCanvas | the program that writes it |
| Susie | an old plug-in for this Japanese viewer is named in XnView's forum; it was not found for this page |

## Documentation

- [Question in XnView's forum](https://newsgroup.xnview.com/viewtopic.php?p=43529), January 2007: a user lists the formats of openCanvas by version, and offers samples and plug-ins
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/o/oci.trid.xml)

## Samples

None recorded yet.

## Original software

- [openCanvas 4.5.20](https://archive.org/details/open-canvas-4.5), 2007
- [openCanvas 5.05e](https://archive.org/details/setup_oC5_05e)

## Related formats

- [openCanvas event file](../o/opencanvas-event.md): the strokes of the pen
- [WPB (openCanvas)](../w/wpb-opencanvas.md): the format of version 1

## Technical specification

Not published. By the names in TrID's rule the file is made of blocks with names of four letters, but no source says what they hold.

## Open questions and notes

None recorded yet.

## Sources

- [Question in XnView's forum](https://newsgroup.xnview.com/viewtopic.php?p=43529)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/o/oci.trid.xml)

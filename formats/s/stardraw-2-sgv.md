---
id: stardraw-2-sgv
name: "StarDraw 2.0 drawing (SGV)"
also_known_as: []
kinds: ["vector"]
extensions: ["sgv"]
mime_types: []
platforms: []
developers: ["Star Division"]
first_released: "<=1993"
date_basis: "sourced limit: [StarDraw 2.0, German](https://archive.org/details/StarDivisionStarDraw2.0German), dated 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification", "platform"]
---

# StarDraw 2.0 drawing (SGV)

Drawings of StarDraw 2.0, a drawing program by Star Division.

## How to recognise it

Starts with `4A 4A` (`JJ`). StarWriter's `.sgf` pictures share this header; a number for the type tells them apart.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| StarDraw 2.0 (closed) | the original program |
| [Apache OpenOffice](https://github.com/apache/openoffice/tree/085a44c2023a98250ef1ad97f49ab703c89f5773) (open) | imports the file |

## Documentation

- [sgvmain.cxx](https://github.com/apache/openoffice/blob/085a44c2023a98250ef1ad97f49ab703c89f5773/main/svtools/source/filter/sgvmain.cxx): the import code
- [sgfbram.cxx](https://github.com/apache/openoffice/blob/085a44c2023a98250ef1ad97f49ab703c89f5773/main/svtools/source/filter/sgfbram.cxx): the header
- [List of filters](https://wiki.openoffice.org/wiki/Framework/Article/Filter/FilterList_SO_7) on the OpenOffice wiki: "SGV - StarDraw 2.0", import only

## Samples

None recorded yet.

## Original software

- [StarDraw 2.0, German](https://archive.org/details/StarDivisionStarDraw2.0German) (1993) at the Internet Archive, two disk images

## Related formats

- [StarDraw 1.0 drawing](../s/stardraw-1-drawing.md): another file of StarDraw
- [SDA (StarOffice)](../s/sda-staroffice.md): the drawings of StarOffice

## Technical specification

No written description was found. The import code of OpenOffice shows the layout.

## Open questions and notes

None recorded yet.

## Sources

- [sgvmain.cxx](https://github.com/apache/openoffice/blob/085a44c2023a98250ef1ad97f49ab703c89f5773/main/svtools/source/filter/sgvmain.cxx)
- [sgfbram.cxx](https://github.com/apache/openoffice/blob/085a44c2023a98250ef1ad97f49ab703c89f5773/main/svtools/source/filter/sgfbram.cxx)
- [List of filters](https://wiki.openoffice.org/wiki/Framework/Article/Filter/FilterList_SO_7)

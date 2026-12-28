---
id: spot-satellite-scene
name: "SPOT satellite scene (CEOS)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dat"]
mime_types: []
platforms: []
developers: []
first_released: "~1986"
date_basis: "estimate, with a sourced limit of >=1986"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "specification", "samples"]
---

# SPOT satellite scene (CEOS)

Pictures from the SPOT satellites, which photograph the Earth. The first, SPOT 1, was launched on 22 February 1986.

## How to recognise it

No signature was found in the sources read.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| netpbm spottopgm spottopgm | decodes the picture |
| XnView | named in its format list, depth unknown |
| netpbm spottopgm | reads one band at a time; made with only a few example files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [netpbm: spottopgm](https://netpbm.sourceforge.net/doc/spottopgm.html)
- [Wikipedia: SPOT](https://en.wikipedia.org/wiki/SPOT_(satellite))

## Samples

None recorded yet.

## Original software

There is no original program: the files are how the pictures of the satellites were given out.

## Related formats

- [Spot DIMAP](../s/spot-dimap.md): a later way to deliver the pictures

## Technical specification

One or three bands. Pictures have about 3000 lines of 3000 or more pixels. The file gives the width but not the number of lines, says netpbm's manual.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/SPOT_(satellite)>
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 396
- <https://netpbm.sourceforge.net/doc/spottopgm.html>

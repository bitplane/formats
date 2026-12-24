---
id: ukirt-ircam
name: "IRCAM observation file (UKIRT)"
also_known_as: ["IRCAM container file"]
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "<=1990"
date_basis: "dates in the file names of the converter's examples"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# IRCAM observation file (UKIRT)

IRCAM was an infrared camera at the United Kingdom Infrared Telescope. One file holds many observations, each with its picture. The container is that of [Starlink NDF](../s/starlink-ndf.md), with a tree of its own.

## How to recognise it

- The file starts with `53 44 53` ("SDS") and a version byte, like any HDS file.
- The tree has the items `OBS` and `GENERAL` at the top.

## Versions and variants

- None known. Programs such as IRCAMPACK work on the NDF files that the converter makes, one per picture.

## What opens it

| Program | What it does |
|---|---|
| [Starlink software](https://github.com/Starlink/starlink) | IRCAM2NDF in its CONVERT package turns each observation into an NDF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ircam2ndf.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/convert/ircam2ndf.f), Starlink's converter; its notes list the items
- [SUN/177, IRCAMPACK](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/obsolete/ircampack/sun177.tex), manual of programs that work on the converted files, LaTeX source

## Samples

None recorded yet.

## Original software

- The camera's own software. The format was described in "IRCAM User Note 11", which was not found.

## Related formats

- [Starlink NDF and HDS](../s/starlink-ndf.md): the container, byte by byte
- [Figaro DST](../f/figaro-dst.md): another tree in the same container

## Technical specification

The bytes of the container are on the page [Starlink NDF and HDS](../s/starlink-ndf.md). The tree:

| Item | Content |
| --- | --- |
| `OBS(n).PHASEA.DATA_ARRAY` | Picture of the object or sky |
| `OBS(n).PHASEB.DATA_ARRAY` | Chopped image of the sky. Chopping was not yet in use when the converter was written |
| `OBS(n).KTCA.DATA_ARRAY` | Electronic zero level that belongs to phase A |
| `OBS(n).KTCB.DATA_ARRAY` | The same for phase B |
| `DATA_SCALE`, `DATA_ZERO` beside each `DATA_ARRAY` | True value = `DATA_ZERO` + `DATA_SCALE` x stored value; 1 and 0 if missing |
| `OBS(n).DATA_BLANK` | Value that marks a missing pixel |
| `OBS(n).TITLE`, `DATA_LABEL`, `DATA_UNITS`, `DATA_OBJECT` | Texts |
| `OBS(n).AXIS1_LABEL`, `AXIS1_UNITS`, `AXIS2_LABEL`, `AXIS2_UNITS` | Names of the axes |
| `GENERAL.INSTRUMENT.PLATE_SCALE` | Seconds of arc per pixel |
| `GENERAL.ID`, `GENERAL.TELESCOPE` | Further facts on the session |

Observations count from 1.

## Open questions and notes

- The tree is known here from one converter only.
- The converter's notes say `DATA_OBJECT` where its code looks for `OBJECT_NAME`.

## Sources

- Telescope: [SUN/232](https://starlink.eao.hawaii.edu/docs/sun232.htx/sun232.html), manual of a later program for IRCAM pictures
- [ircam2ndf.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/convert/ircam2ndf.f)
- [SUN/177, IRCAMPACK](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/obsolete/ircampack/sun177.tex)

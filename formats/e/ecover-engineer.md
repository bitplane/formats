---
id: ecover-engineer
name: "eCover Engineer project and model"
also_known_as: ["ECO", "EMO"]
kinds: ["3D model or scene", "raster"]
extensions: ["eco", "emo"]
mime_types: []
platforms: ["Windows"]
developers: ["Adolix"]
first_released: "<=2004"
date_basis: "sourced limit: the oldest copy of the program that was found"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "specification", "MIME type"]
---

# eCover Engineer project and model

Files of eCover Engineer, a program that makes pictures of boxes, books and discs to advertise software and e-books. A project (`.eco`) holds the user's work. A model (`.emo`) is the 3D shape.

## How to recognise it

From TrID's samples:

| Ending | First bytes | Samples |
|---|---|---|
| `.eco` | `65 63 65 63 00` (`ecec` and a zero) | 49 |
| `.emo` | `00 00 80 3F` three times: the number 1.0 as floating point | 13 |

The beginning of `.emo` is weak: other files can start the same way.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| eCover Engineer (closed) | the original program |

## Documentation

- TrID: [`.eco`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/eco-ee.trid.xml) and [`.emo`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/emo-ee.trid.xml)
- [eCover Engineer](https://www.adolix.com/ecover-engineer/), Adolix: what the program does

## Samples

None recorded yet.

## Original software

- [eCover Engineer](https://www.adolix.com/ecover-engineer/), current version, with the [trial](https://www.adolix.com/download/eCoverEngineerSetup.exe) (Windows)
- [eCover Engineer](https://archive.org/details/tucows_375868_eCover_Engineer) (Windows, 2004)

## Related formats

None known.

## Technical specification

Not published. TrID's samples of `.eco` have the text `.JPG` inside, so projects seem to name JPEG pictures.

## Open questions and notes

None recorded yet.

## Sources

- [`.eco`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/eco-ee.trid.xml)
- [`.emo`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/emo-ee.trid.xml)
- [eCover Engineer](https://www.adolix.com/ecover-engineer/)

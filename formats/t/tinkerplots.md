---
id: tinkerplots
name: "TinkerPlots document"
also_known_as: ["TinkerPlots tp3"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["tp", "tp3"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Clifford Konold and Craig Miller", "Learn Troop"]
first_released: "2004"
date_basis: "first release of TinkerPlots"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["reverse engineering", "second reader"]
---

# TinkerPlots document

Documents of TinkerPlots, a program with which school pupils and students explore data. A document holds the data as cards and tables, and the plots, pictures and texts made with them. Version 3 has a new format, which is ordinary CBOR and can be read without the program.

## How to recognise it

| File | How it starts |
|---|---|
| `.tp`, versions 1 and 2 | `PloTTdoc`, then `kDFH` at offset 12 |
| `.tp3`, version 3 | a CBOR map. Two samples start with `AD 75` and the text `an_object_is_in_focus` |

The first row is from TrID's list, made from 107 files, and agrees with a sample. The key `tinkerplots_version` is a surer sign of a `.tp3` file than its first bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| TinkerPlots 3 (Windows, macOS, closed) | the maker's own program |
| TinkerPlots 2.3 (Windows, Mac OS up to 10.14, closed) | the older program, still offered |

## Documentation

- [Release history](https://www.tinkerplots.com/release-history) of TinkerPlots, by the maker
- [RFC 8949](https://www.rfc-editor.org/rfc/rfc8949.html), the standard for CBOR
- [TrID's definition of .tp](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/t/tp.trid.xml), from 107 files
- [TinkerPlots](https://en.wikipedia.org/wiki/TinkerPlots) on Wikipedia
- [Evaluating Data Analysis Software: The Case of TinkerPlots](https://archive.org/details/ERIC_EJ793972), a paper of 2007 (only the summary was read)

## Samples

- [Alligators.tp](https://www.tinkerplots.com/activity-files/Alligators/Alligators.tp), 11 KB, and [Alligators.tp3](https://www.tinkerplots.com/activity-files/Alligators/Alligators.tp3), 12 KB: the same data in both formats
- [Fish.tp3](https://www.tinkerplots.com/activity-files/Fish/Fish.tp3), 30 KB
- [More data sets](https://www.tinkerplots.com/activities/more-data-sets), each in both formats

## Original software

- [TinkerPlots 3.0 and 2.3](https://www.tinkerplots.com/get) for Windows and Mac OS. Without a licence they run in a preview mode

Neither was opened for this page.

## Related formats

None known.

## Technical specification

**Version 3.** The whole file is one CBOR map. The two samples were decoded to the last byte, and both have these thirteen keys:

| Key | Holds |
|---|---|
| `collections` | the data: names and values of the attributes, their colours and order |
| `cards_objects`, `table_objects` | the cards and tables on the page |
| `plot_objects` | the plots |
| `picture_objects`, `text_objects` | pictures and texts |
| `slider_objects`, `sampler_objects` | sliders and the machines that draw samples |
| `tinkerplots_version`, `operating_system` | what wrote the file, such as 3.0.22 on Windows |
| `an_object_is_in_focus`, `in_focus_object_id`, `history_animation_enabled` | the state of the program |

Objects have a number, a place and a size, such as `x_position` and `x_size`. How the plots are drawn from the settings isn't written down.

**Versions 1 and 2.** Not known beyond the first bytes. Numbers in the sample look big-endian, and there are blocks with names of four letters. One of them is `DIB `, the name for a Windows bitmap.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Release history](https://www.tinkerplots.com/release-history): first release in 2004, version 3.0 with `.tp3` in 2020
- [RFC 8949](https://www.rfc-editor.org/rfc/rfc8949.html)
- [TrID's definition of .tp](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/t/tp.trid.xml)
- [TinkerPlots](https://en.wikipedia.org/wiki/TinkerPlots)
- [Evaluating Data Analysis Software: The Case of TinkerPlots](https://archive.org/details/ERIC_EJ793972)

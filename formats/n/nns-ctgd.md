---
id: nns-ctgd
name: "CTGD texture (Memory Tales: Time Travel)"
also_known_as: ["TGD"]
kinds: ["texture"]
extensions: ["tgd", "ctgd"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Most Wanted Entertainment"]
first_released: "<=2010"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# CTGD texture (Memory Tales: Time Travel)

The pictures of the game Memory Tales: Time Travel on the Nintendo DS. The sections have the names of Nintendo's own texture tools, which put them behind a Targa picture. Here the picture before them is left out.

## How to recognise it

At offset 4 comes the text `nns_`, mostly `nns_frmt`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/MostWantedEntertainment/plugin_most_wanted_ent/Images/Ctgd.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Ctgd.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/MostWantedEntertainment/plugin_most_wanted_ent/Images/Ctgd.cs): the reader this page follows
- [Kuriimu, `CTGD.cs`](https://github.com/IcySon55/Kuriimu/blob/ebfbf8de50755cc32a7e1ea4aee394628d49d3d2/src/image/image_ctgd/CTGD.cs): the older version of the same reader

## Samples

None recorded yet.

## Original software

Not found. The shops sold the game as Mystery Tales: Time Travel; the readers call it Memory Tales. Neither name was found among the titles on archive.org. The site mwe.hu, tried as the maker's, only shows a note that it is being rebuilt.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file begins with width and height, 2 bytes each. Then come sections up to the end of the file: a name of 8 letters, the size of the section with its 12 bytes of head (4 bytes), and the data.

- `nns_frmt`: the format as text. The reader knows only `palette256`
- `nns_txel`: the pixels, one byte each, row by row
- `nns_pcol`: the palette, 2 bytes for a colour: from the top one free bit, 5 bits of blue, 5 of green, 5 of red

## Open questions and notes

None recorded yet.

## Sources

- Date: [Worthplaying, news of 30 July 2010](https://worthplaying.com/article/2010/7/30/news/75882-mystery-tales-time-travel-nds-announced): the game is announced for September 2010
- [Kuriimu2, `Ctgd.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/MostWantedEntertainment/plugin_most_wanted_ent/Images/Ctgd.cs)
- [Kuriimu, `CTGD.cs`](https://github.com/IcySon55/Kuriimu/blob/ebfbf8de50755cc32a7e1ea4aee394628d49d3d2/src/image/image_ctgd/CTGD.cs)

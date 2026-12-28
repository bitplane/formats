---
id: apollo-hdru
name: "Apollo HDRU"
also_known_as: []
kinds: ["raster"]
extensions: ["hdru", "hdr", "gn"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1985"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "samples", "original software"]
---

# Apollo HDRU

A scanned black-and-white page that XnView lists as Apollo HDRU. A link to Apollo Computer, whose name it has, was not found.

## How to recognise it

The first two bytes are `01 01`, according to PNGCrushCS. The extensions are `.hdru`, `.hdr` and `.gn`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | partial: uncompressed pages only; Group 3 and Group 4 refused; own claims: written files checked with XnView |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

Not found. The titles and texts on archive.org were searched for the name on 28 December 2026.

## Related formats

- [HRU](../h/hru.md): XnView's list has it next to this one, and the ArchiveTeam wiki calls its origin unknown, says PNGCrushCS

## Technical specification

The only source is PNGCrushCS, which worked it out by giving XnView files built on a guess. The header has 16 bytes, big-endian: `01 01`, kind of compression (none, Group 3 or Group 4 fax), dots per inch, width, height, and 6 bytes that seem to do nothing. The picture has one bit per pixel, and a set bit is white.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 44
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/ApolloHdru`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/ApolloHdru)

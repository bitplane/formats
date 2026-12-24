---
id: fear-model00p
name: "F.E.A.R. model (MODEL00P)"
also_known_as: ["MODL"]
kinds: ["3D model or scene"]
extensions: ["model00p"]
mime_types: []
platforms: ["Windows"]
developers: ["Monolith Productions"]
first_released: "<=2005"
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

# F.E.A.R. model (MODEL00P)

Models of the shooter F.E.A.R. by Monolith Productions. Only a small part of the layout is known from an open source: the one reader found gets to the mesh by trial and by skipping blocks of unknown contents.

## How to recognise it

The file begins with `MODL!` and three zero bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the mesh of some files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [Viewer_ARCH00_LTAR_MODEL00P_MODL.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARCH00_LTAR_MODEL00P_MODL.java)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

The file starts with a list of counts and lengths, 4 bytes each. Among them are the number of nodes or similar entries of 39 bytes and the length of a block with the names of the parts. The names follow, then the entries, then many blocks whose purpose is not known, among them a list of names of other files (length in 2 bytes, then the text).

Near the end stand two blocks that are understood, each with its length:

- the corner points: 64 bytes each, beginning with the position, the normal (3 floating-point numbers each) and the texture coordinates (2 floating-point numbers);
- the indices, 2 bytes each, three for a triangle.

## Open questions and notes

- The comments in the reader say often that something is a guess. A page with the full layout would need another source.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/"F.E.A.R._(video_game)">
- [Viewer_ARCH00_LTAR_MODEL00P_MODL.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARCH00_LTAR_MODEL00P_MODL.java)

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
needs: ["date", "samples"]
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

- [F.E.A.R., demo](https://archive.org/details/F.e.a.r.FirstEncounterAssaultReconDemo): 2005, `fear_spdemo_en.exe` (678,081,814 bytes)
- [F.E.A.R., several demos and test versions](https://archive.org/details/fear_pm_demo_eng): among them `fear_mpdemo_en.exe` (473,365,672 bytes) for several players, and those of the add-ons, `fearxp_spdemo_en.exe` (579,207,879 bytes) and `fear_pm_demo_eng.exe` (770,512,998 bytes)
- [F.E.A.R.](https://archive.org/details/f.e.a.r.-first-encounter-assault-recon-2005-monolith-sierra-5-cd-set): 2005, images of the five discs
- [F.E.A.R. on Steam](https://store.steampowered.com/app/21090/): sold for Windows

The files are not visible in the file lists.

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

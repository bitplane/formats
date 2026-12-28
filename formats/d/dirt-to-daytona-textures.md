---
id: dirt-to-daytona-textures
name: "Dirt to Daytona textures"
also_known_as: ["!IGM", "Monster Games IMG", "Monster Games TEX"]
kinds: ["raster", "texture"]
extensions: ["img", "tex"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Monster Games"]
first_released: "<=2002"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# Dirt to Daytona textures

Two related kinds of textures from the racing game NASCAR: Dirt to Daytona by Monster Games. They are kept in archives that start with `0TSR`. Test Drive: Eve of Destruction, by the same company, has the `.tex` kind too.

## How to recognise it

Game Extractor looks for `!IGM` at the start. This is a mark that the archive puts before every entry, not only before pictures. A tool that unpacks the archive may remove it. After it come the width, the height and the number of levels.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the largest level of both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_RES_0TSR_3_IMG_IGM.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RES_0TSR_3_IMG_IGM.java): the `.img` kind
- [Game Extractor, `Viewer_RES_0TSR_3_TEX_IGM.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RES_0TSR_3_TEX_IGM.java): the `.tex` kind
- [Game Extractor, `Viewer_RES_0TSR_4_TEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RES_0TSR_4_TEX.java): the same in Test Drive: Eve of Destruction
- [eod-recomp, `rst0.py`](https://github.com/catsandsoup/eod-recomp/blob/da81069b598b713640f4151c7d5b2cbbb93e2634/tools/rst0.py): the archive and its marks. The repository has a file for Claude (`CLAUDE.md`), and many of its commits are marked as written with it
- [vgm-tools, `monster_games_srt0.bms`](https://github.com/bnnm/vgm-tools/blob/d61e96fb64f0ac0644c117bc510557210b649e53/bms/archives/monster_games_srt0.bms): versions of the archive and the games that use them

## Samples

None recorded yet.

## Original software

- [PlayStation 2 discs, K to R](https://archive.org/details/PS2-part2-CHD-Arquivista), a collection of American discs, with `NASCAR - Dirt to Daytona (US).chd`; an account at archive.org is needed
- [PlayStation 2 discs, S to Z](https://archive.org/details/PS2-part3-CHD-Arquivista), the same collection, with `Test Drive - Eve of Destruction (US).chd`

## Related formats

None known.

## Technical specification

All places are counted from the byte after `!IGM`. Numbers have the low byte first.

| Offset | Size | `.img` | `.tex` |
|---|---|---|---|
| 0 | 4 | width | width |
| 4 | 4 | height | height |
| 8 | 4 | number of levels | number of levels |
| 12 | 1 | pixel format | pixel format |
| 13 | 11 | not known | not known |
| 24 | 4 | not known | place of the palette, 0 if there is none |
| 28 | 4 | not known | place of the pixels |
| 32 | 4 | place of the palette | |

**`.img`:** only pixel format 4 is known. The palette has 256 colours of red, green, blue and opacity. The pixels follow it, one byte each, top row first.

**`.tex`:** the palette has 256 colours of 4 bytes. The reader takes them as opacity, red, green, blue.

| Format | Pixels |
|---|---|
| 0 | 4 bits with palette |
| 1 | 8 bits with palette |
| 2 | 16 bits: blue in bits 0 to 4, green in 5 to 9, red in 10 to 14 |

With formats 0 and 1 the pixels are in the mixed order of the PlayStation 2; the reader puts them back in rows.

**Test Drive: Eve of Destruction.** The `.tex` files come without `!IGM` and start with the width. The palette is at 128.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/NASCAR:_Dirt_to_Daytona>
- [Game Extractor, `Viewer_RES_0TSR_4_TEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RES_0TSR_4_TEX.java)
- [Game Extractor, `Viewer_RES_0TSR_3_IMG_IGM.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RES_0TSR_3_IMG_IGM.java)
- [Game Extractor, `Viewer_RES_0TSR_3_TEX_IGM.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RES_0TSR_3_TEX_IGM.java)
- [eod-recomp, `rst0.py`](https://github.com/catsandsoup/eod-recomp/blob/da81069b598b713640f4151c7d5b2cbbb93e2634/tools/rst0.py)
- [vgm-tools, `monster_games_srt0.bms`](https://github.com/bnnm/vgm-tools/blob/d61e96fb64f0ac0644c117bc510557210b649e53/bms/archives/monster_games_srt0.bms)

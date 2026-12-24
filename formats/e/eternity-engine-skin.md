---
id: eternity-engine-skin
name: "Eternity Engine Player Skin"
also_known_as: ["Doom Legacy skin"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["skn"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Team Eternity"]
first_released: ""
date_basis: "no source"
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

# Eternity Engine Player Skin

A short text that gives the player of a Doom game another look. It names a set of sprites, the faces for the status bar and the sounds. The Eternity Engine reads it; the idea comes from Doom Legacy.

## How to recognise it

A text with lines such as `name`, `sprite` and `face`. It is an entry in a WAD file, beside the pictures it names.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Eternity Engine](https://github.com/team-eternity/eternity/blob/cb61b0d3c28365fb3af28c18d7175c2ced83761d/source/p_skin.cpp) (C++) | reads the text and draws the player with the sprites |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The layout is taken from [the source of the Eternity Engine](https://github.com/team-eternity/eternity/blob/cb61b0d3c28365fb3af28c18d7175c2ced83761d/source/p_skin.cpp).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Doom picture format / flat](../d/doom-picture-format-flat.md) is a picture format of the same games

## Technical specification

One setting on each line: a word, then its value. An equals sign counts as a space. `//`, `;` and `#` start a comment.

| Word | What it is |
|---|---|
| `name` | the name of the skin |
| `sprite` | the four letters with which the names of the sprites start. If missing, they are taken from the next entry of the WAD file |
| `face` | up to three letters for the names of the faces in the status bar. If missing: `STF` |
| `dsplpain`, `dspdiehi`, `dsoof` and ten others | the entry to play instead of that sound of the game |

The pictures are ordinary sprites of the game. Their names are the four letters and then the frame and the direction, 6 or 8 letters in all.

## Open questions and notes

- The extension `.skn` comes from a list of formats. The engine finds the text inside a WAD file. The part of the source that searches for it wasn't read.

## Sources

- Date: no source
- [Eternity Engine, p_skin.cpp](https://github.com/team-eternity/eternity/blob/cb61b0d3c28365fb3af28c18d7175c2ced83761d/source/p_skin.cpp)

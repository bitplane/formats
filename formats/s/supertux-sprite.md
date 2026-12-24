---
id: supertux-sprite
name: "SuperTux sprite"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "animation"]
extensions: ["sprite"]
mime_types: []
platforms: ["Windows", "Linux", "Mac OS X"]
developers: ["SuperTux team"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "second reader"]
---

# SuperTux sprite

Text files of the free game SuperTux that tell how a figure moves. The pictures themselves are in other files, mostly PNG; the sprite file names them for each action.

## How to recognise it

Text in brackets, as in Lisp. The first word is `supertux-sprite`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SuperTux](https://github.com/SuperTux/supertux) (Windows, Linux, macOS) | reads them for the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [sprite_data.cpp](https://github.com/SuperTux/supertux/blob/372379e60b53ceb8d77dc9d74e3a69d2e17bf2dd/src/sprite/sprite_data.cpp), the game's reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [SuperTux font](../s/supertux-font.md): the font files of the same game

## Technical specification

From the game's own source. No second reader was found.

The file is one list, `(supertux-sprite ...)`, with an `(action ...)` for each movement. An action can have these entries:

| Entry | Meaning |
|---|---|
| `name` | name of the action |
| `images` | the picture files, one per frame, from the same folder |
| `regions` | frames cut out of one file: `(region FILE X Y WIDTH HEIGHT)` |
| `surfaces` | frames described in more detail |
| `fps` | frames per second |
| `loops` | how often it runs |
| `loop-frame` | the frame at which it starts again, counted from 1 |
| `hitbox` | the part that can be touched: x, y and, if given, width and height |
| `unisolid` | solid only from one side |
| `family_name` | name of a group of actions |
| `mirror-action` | takes the frames of another action, mirrored left to right |
| `flip-action` | the same, mirrored top to bottom |
| `clone-action` | takes the frames of another action as they are |

An action whose frames are taken must stand earlier in the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [sprite_data.cpp](https://github.com/SuperTux/supertux/blob/372379e60b53ceb8d77dc9d74e3a69d2e17bf2dd/src/sprite/sprite_data.cpp)

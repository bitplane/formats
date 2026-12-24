---
id: isle-of-the-dead-font
name: "Isle of the Dead font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Rainmaker Software"]
first_released: "<=1993"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "no known tool"
status: researched
needs: ["date", "samples", "original software", "software that opens it"]
---

# Isle of the Dead font

The bitmap font of the game Isle of the Dead. It has one byte for each pixel, but only two colours.

## How to recognise it

There is no signature. The number of characters at offset 4 times the width and the height, plus 18, is the length of the file.

## Versions and variants

None recorded.

## What opens it

None known. ModdingWiki names no program either.

## Documentation

- [ModdingWiki, Isle of the Dead Font Format](https://moddingwiki.shikadi.net/wiki/Isle_of_the_Dead_Font_Format): the format

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | width of all characters |
| 1 | 1 | height of all characters |
| 2 | 2 | 0 |
| 4 | 2 | number of characters. The game's font has 89 |
| 6 | 12 | name of the font |
| 18 | | the characters |

A character has width × height bytes. A 1 is a pixel of the letter, a 0 is background. The example in the wiki shows the rows from the top.

The first character is `!` (33), so the font ends with `z`. The space is in the place of `_` (95).

## Open questions and notes

- The page rests on the wiki alone. It doesn't give the byte order of the number at offset 4. DOS programs normally have the low byte first.

## Sources

- Date: [Wikipedia, Isle of the Dead](https://en.wikipedia.org/wiki/Isle_of_the_Dead_(video_game)): the game came out in 1993. The format is at least as old
- [ModdingWiki, Isle of the Dead Font Format](https://moddingwiki.shikadi.net/wiki/Isle_of_the_Dead_Font_Format)

---
id: nancy-drew-font
name: "Nancy Drew game font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["HeR Interactive"]
first_released: "<=1996"
date_basis: "sourced limit: the year of The Vampire Diaries, the older game with the same engine"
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

# Nancy Drew game font

The fonts of the Nancy Drew adventure games by HeR Interactive (from 1998) and of an older game about vampires with the same engine. The letters are in an ordinary picture of the game. A part of the game's start file says where each one is.

## How to recognise it

There is no signature. The description is a chunk in the start file of the game, and begins with the name of a picture.

## Versions and variants

| Games | Letters | Lists of places |
|---|---|---|
| up to the fifth Nancy Drew game | 78 | 19 |
| from the sixth | 105 | 46, with letters of western Europe |
| from the tenth | 115 | 56 |
| from the fifteenth | 117 | 58 |
| Russian versions | 179 | the first 19, then others |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays several of the games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/nancy/font.cpp) and [`util.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/nancy/util.cpp)

## Samples

None recorded yet.

## Original software

- [Nancy Drew: Message in a Haunted Mansion](https://archive.org/details/nancy-drew-message-in-a-haunted-mansion) (HeR Interactive, 2000, Windows)
- [Nancy Drew: Secrets Can Kill](https://archive.org/details/nancy-drew-secrets-can-kill-repack) (1998, Windows). Changed copy: it has a new installer; no unchanged copy was found
- [The Vampire Diaries](https://archive.org/details/TheVampireDiaries1996) (1996, Windows): the older game about vampires

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Size | Meaning |
|---|---|
| 33 | name of the picture; 10 in the first games, up to the second Nancy Drew |
| 30 | a text about the font |
| 4 + 4 | x and y to add for the first colour |
| 4 + 4 | x and y to add for the second colour |
| 2 | width of the space |
| 2 | space between letters, with sign |
| 2 each | which rectangle a group of characters starts with |
| 16 each | the rectangles |

The picture holds the whole set of letters more than once, in several colours. The two shifts lead to the other sets.

**Groups.** The first 19 numbers are for: capital letters, small letters, digits, full stop, comma, equals sign, colon, dash, question mark, exclamation mark, per cent, ampersand, asterisk, left bracket, right bracket, plus, apostrophe, semicolon, slash. Capital letters, small letters and digits stand in order from there on. Later games add a number for each accented letter and for more signs.

**Rectangle:** left, top, right and bottom, 4 bytes each. Right and bottom are the last pixel that belongs to the letter, not the one after it.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.
- In the vampire game ScummVM takes one pixel off the width again when it draws.

## Sources

- Date and maker: <https://en.wikipedia.org/wiki/Nancy_Drew:_Secrets_Can_Kill>
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/nancy/font.cpp)
- [`util.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/nancy/util.cpp)
- Date: [archive.org](https://archive.org/details/TheVampireDiaries1996) gives 1996 for The Vampire Diaries

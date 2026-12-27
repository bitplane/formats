---
id: im-meen-textures
name: "I.M. Meen textures (IMG)"
also_known_as: ["IMG (Meen)", "Chill Manor textures"]
kinds: ["raster", "texture", "game graphics, sprite or bitmap font"]
extensions: ["img"]
mime_types: []
platforms: ["DOS"]
developers: ["Animation Magic"]
first_released: "<=1995"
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

# I.M. Meen textures (IMG)

Wall pictures, switches and figures of two first-person learning games for DOS by Animation Magic: I.M. Meen (1995) and Chill Manor. One file holds a whole set. Chill Manor's files have each picture in several sizes and pack the figures in another way.

## How to recognise it

There is no signature, and `.img` is used by many other formats. In I.M. Meen the list of offsets starts at byte 2 when the first number is 1, or else at 2 + 2 × that number, and the first offset points just behind the list.

## Versions and variants

| Version | Plain pictures | Pictures with clear parts |
|---|---|---|
| I.M. Meen | 64 × 64 | columns, each a list of runs |
| Chill Manor | up to 128 high, with smaller copies | lines of short codes, with smaller copies |

## What opens it

| Program | What it does |
|---|---|
| [Reader in Python](https://www.classicdosgames.com/forum/viewtopic.php?p=8950) (2025) | posted as source code in a forum, for the files of both games |
| [Converter in Delphi](https://www.classicdosgames.com/forum/viewtopic.php?p=3925) | an older one from the same thread |

No finished program was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: IMG Format (Meen)](https://moddingwiki.shikadi.net/wiki/IMG_Format_(Meen)): the file of the first game
- [RGB Classic Games forum: a reader in Python for both games](https://www.classicdosgames.com/forum/viewtopic.php?p=8950), from 2025, with the packed pictures of Chill Manor
- [The same thread: notes on the game's files](https://www.classicdosgames.com/forum/viewtopic.php?p=3881) and [an older converter in Delphi](https://www.classicdosgames.com/forum/viewtopic.php?p=3925)

## Samples

None recorded yet.

## Original software

I.M. Meen and Chill Manor by Animation Magic. No page of the maker was found.

- [I.M. Meen](https://archive.org/details/msdos_I.M._Meen_1995) (1995) for DOS, a copy of the CD
- [Chill Manor](https://archive.org/details/chill-manor) (1996) for DOS, the CD
- [Chill Manor, a demo](https://archive.org/details/CHILL_201407) (1996)

None of them was opened for this page.

## Related formats

- [KONTRON](../k/kontron.md): another format with this ending

## Technical specification

Numbers are little-endian. Pixels are bytes, stored column by column. The palette is that of the game's `GAME_SCR.PCX`.

**Start of the file, I.M. Meen**

The first number (2 bytes) says where the list of offsets starts: at 2 + 2 × the number. The numbers behind it (2 bytes each) count, in this order, plain wall pictures, switches, pictures with clear parts, and switches again. If the first number is 1, only one count follows and there are no pictures with clear parts. The offsets have 4 bytes each, and a picture ends where the next one starts.

A plain picture is 64 × 64 bytes.

**Pictures with clear parts, I.M. Meen**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | first column that has pixels |
| 2 | 2 | last column that has pixels |
| 4 | 2 each | for each of these columns, where its runs start, counted from the start of the picture |

A run has three numbers of 2 bytes: the row after its last, its first row, and where its pixels are, counted from the start of the picture. The picture is 64 × 64. A first number of 0 ends the column. The last two numbers can be negative.

**Chill Manor**

Each picture starts with 7 numbers of 4 bytes, counted from the start of the picture: where the data starts, then where the full picture and each smaller copy end. A 0 ends the list early.

A plain picture has no size of its own. The Python reader takes the largest of 64, 32, 16 and so on that divides the number of bytes and leaves a height of 128 or less.

A picture with clear parts starts with this header:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | height |
| 2 | 2 | width |
| 4 | 2 | empty pixels before each line |
| 6 | 2 | not known; the reader doesn't use it |
| 8 | 2 | empty lines before the first |
| 10 | 2 | take away the number at 8 to get how many lines follow the first |
| 12 | 2 | where the first line starts |
| 14 | 2 each | where each of the other lines starts |

A line that starts with hex FF is empty. Otherwise it consists of codes:

| Code (hex) | Meaning |
|---|---|
| 80 and up | pass over as many pixels as the low 7 bits say |
| 01 to 7F | that many pixels follow |
| 00 | at the start of a line 128 pixels follow; later on, the rest of the line |

The lines are columns of the picture. After all lines are laid out as rows, the reader turns the result a quarter to the right, so the first line becomes the rightmost column, and the height in the header becomes the width.

## Open questions and notes

- The meaning of the two counts of switches isn't sure.
- The `.CMP` files of the same games weren't decoded by the people in the forum.
- Chill Manor's part rests on one reader; a search found no other.

## Sources

- Date: <https://en.wikipedia.org/wiki/I.M._Meen>
- [ModdingWiki: IMG Format (Meen)](https://moddingwiki.shikadi.net/wiki/IMG_Format_(Meen))
- [RGB Classic Games forum: a reader in Python for both games](https://www.classicdosgames.com/forum/viewtopic.php?p=8950)
- [The same thread: notes on the game's files](https://www.classicdosgames.com/forum/viewtopic.php?p=3881)
- [an older converter in Delphi](https://www.classicdosgames.com/forum/viewtopic.php?p=3925)

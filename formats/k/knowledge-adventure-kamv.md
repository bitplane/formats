---
id: knowledge-adventure-kamv
name: "Knowledge Adventure KAMv film"
also_known_as: ["KAMv", "Space Adventure MOV"]
kinds: ["video", "animation"]
extensions: ["mov"]
mime_types: []
platforms: ["DOS"]
developers: ["Knowledge Adventure"]
first_released: "<=1993"
date_basis: "sourced limit: the year in the title of the program at the Internet Archive"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "software that opens it", "reverse engineering"]
---

# Knowledge Adventure KAMv film

Films without sound on the disc of Space Adventure, a program for children. Only the head is known, not how the pictures are packed. The extension is that of QuickTime, but the file has nothing to do with it.

## How to recognise it

`KAMv` at the start.

## Versions and variants

- Version 1 and 2, told by the byte at 4
- The later films of this maker start with `LzH2` or `LzH3` and are [MOV and IMG (Knowledge Adventure, LzH2)](../k/knowledge-adventure-lzh2.md)

## What opens it

Nothing found besides the program itself.

## Documentation

- MultimediaWiki, [Space Adventure MOV](https://wiki.multimedia.cx/index.php?title=Space_Adventure_MOV): description of the head
- Breaking Eggs And Making Omelettes, [Space Adventure CD-ROM](https://multimedia.cx/eggs/?p=3586)

## Samples

- <http://samples.mplayerhq.hu/game-formats/space-adventure-mov/>
- [Dinosaur Adventure and Space Adventure](https://archive.org/details/Dinosaur_Adventure_Space_Adventure_Knowledge_Adventure_1993), inside the disc image: `.MOV` files in `DINO/MOVIES`, for example `ALLOMOVE.MOV` (January 1993). They were not opened, so it isn't certain that they are of this kind

## Original software

- [Dinosaur Adventure and Space Adventure](https://archive.org/details/Dinosaur_Adventure_Space_Adventure_Knowledge_Adventure_1993) (1993), a disc with both programs
- [Space Adventure with Buzz Aldrin and Tom McDonough](https://archive.org/details/Space_Adventure_With_Buzz_Aldrin_and_Tom_McDonough_Knowledge_Adventure_1994) (1994)
- [Space Adventure for the Macintosh](https://archive.org/details/Knowledge_Adventure_Space_Adventure_-_Macintosh_ENG)

## Related formats

- [MOV and IMG (Knowledge Adventure, LzH2)](../k/knowledge-adventure-lzh2.md), the later format

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `KAMv` |
| 4 | 1 | version, 1 or 2 |
| 5 | 3 | 0 |
| 8 | 2 | n in the lower 15 bits, probably a number of squares. The value is mostly 0x8080 |
| 10 | n × 8 | probably data of the squares |
| | 2 | number of pictures p |
| | p × 2 | size of each picture |
| | 2 | size of a table t, mostly 256 |
| | t | a table that isn't known |
| | | the pictures |

## Open questions and notes

- The sound is in separate files: a folder of the disc has sound files (Creative Voice) named like the films.
- This rests on one description. na_game_tool reads the later films only, and no other reader was found in repositories or with a web search.

## Sources

- [Space Adventure MOV](https://wiki.multimedia.cx/index.php?title=Space_Adventure_MOV)
- [Space Adventure CD-ROM](https://multimedia.cx/eggs/?p=3586)
- Platform: [Wikipedia: Knowledge Adventure](https://en.wikipedia.org/wiki/Knowledge_Adventure): until 1997 its programs were for the IBM PC with MS-DOS

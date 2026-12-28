---
id: legend-entertainment-q
name: "Q video (Legend Entertainment)"
also_known_as: ["Legend Q"]
kinds: ["animation"]
extensions: ["q"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Legend Entertainment"]
first_released: "<=1994"
date_basis: "sourced limit: the dates of the files in the demo of Death Gate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Q video (Legend Entertainment)

Films of several adventure games of Legend Entertainment. The picture is made of tiles of 4 × 4 pixels. Most are drawn with two colours and a pattern or are copied from another place of the same picture. The codes changed several times.

## How to recognise it

The file starts with the bytes 39 68. The version, 3 to 7, follows.

## Versions and variants

| Version (offset 2) | Codes |
|---|---|
| 3, with 0 at offset 3 | first form |
| 3, with another number at offset 3 | second form |
| 4, 5 | third form |
| 6, 7 | third form with sets of colours |

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it. The code 0xF8 of the versions before 6 isn't known |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/q.rs`: a reader of all versions

## Samples

- [Death Gate, demo](https://archive.org/details/DeathGate_1020): `FINAL2.Q`, `MID.Q`, `OPENCROS.Q`, `THEEND.Q` and others
- [Mission Critical](https://archive.org/details/mission-critical): folder `MISSION/Q`, such as `MC001.Q`
- [Callahan's Crosstime Saloon, demo](https://archive.org/details/Callahan_demo): folder `Callahan`, such as `CCS001.Q`

## Original software

- [Death Gate, demo](https://archive.org/details/DeathGate_1020) (Legend Entertainment, 1994, DOS)
- [Death Gate](https://archive.org/details/Death_Gate_1995_Legend) (DOS)
- [Mission Critical](https://archive.org/details/mission-critical) (1995): three discs
- [Callahan's Crosstime Saloon, demo](https://archive.org/details/Callahan_demo)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | bytes 39 68 |
| 2 | 1 | version |
| 3 | 1 | second part of the version |
| 4 | 2 | width: version 3 in pixels, later in tiles |
| 6 | 2 | height, the same |
| 8 | 1 | width of a tile, 4 |
| 9 | 1 | height of a tile, 4 |
| 10 | 2 | number of frames |
| 12 | 4 | unknown |
| 16 | 1 | frames in a second, 0 = 5 |
| 17 | 5 | unknown |
| 22 | 4 | only from version 4 on: not 0 if there is sound |

Then come parts: kind (2 bytes), size of the data (4), data.

| Kind | Data |
|---|---|
| 0 | sound |
| 1 | palette from colour 0 on, red, green, blue up to 63 |
| 2, 3, 4, 11 | frame |
| 5 | up to 128 patterns of 2 bytes |
| 6, 7 | no data are used; the kind chooses the meaning of the code 0xFB in version 4 |
| 8 | the head of a WAV file, for the kind of sound |
| 9 | first half of a frame. It is drawn, but not yet shown |

**Frame.** The tiles go from left to right and from top to bottom. All is done in one picture buffer: a copy from a tile further on gets the old picture, a copy from one further back the new one.

A byte below 0xF8 is the first colour c0, and the next byte is the second colour c1. If both are the same, the tile is filled. Otherwise a pattern follows with a bit for each pixel, the highest bit first, row by row; 0 = c0, 1 = c1. In the first form it always has 2 bytes. In the others a byte below 128 is the number of a stored pattern, and a byte from 128 on is the low byte of a pattern of 2 bytes.

| Byte | First form | Second form | Third form |
|---|---|---|---|
| 0xF9, n | n tiles, see below | the same | the same |
| 0xFA, 2 bytes d | copy the tile d places **further on** | copy the tile with the **number** d | as the second |
| 0xFB | 2 bytes d follow: copy the tile d places back | n follows: n more tiles of the last kind | n follows, see below |
| 0xFC, m | copy from a place nearby | the same with other distances | as the second |
| 0xFD, d | copy the tile d + 1 places further on | the same | the same |
| 0xFE, d | copy the tile d + 1 places back | the same | the same |
| 0xFF | the tile stays as it was | the same | the same |

*0xFC:* the lower half of m is the way in columns, the upper half in rows, both in steps of 4 pixels:

| Half byte | 0 | 1 | 2 | 3–7 | 8 | 9 | 10 | 11–15 |
|---|---|---|---|---|---|---|---|---|
| first form, both | 0 | 1 | 2 | 3–7 | −8 | −1 | −2 | −3 to −7 |
| other forms, columns | 0 | 1 | 2 | 3–7 | −8 | −1 | −2 | −3 to −7 |
| other forms, rows | 8 | 9 | 2 | 3–7 | −8 | −9 | −2 | −3 to −7 |

*0xF9* repeats the step before it for n tiles:

- After 0xFF they stay as they were.
- After 0xFD and 0xFE, except in the first form, each copies over the same distance as before.
- After 0xFC they copy with the same way in the second form and from version 6 on.
- After 0xFA in the second form all copy that same tile.
- In all other cases they become the same as the tile before the 0xF9.

*0xFB* in the second form, and in the third with mode 6: n tiles follow, each only with the data of the last kind of step. After a filled tile that is a colour for each, after a pattern a pattern for each with the two colours as before (after a pattern of 2 bytes always 2 bytes), after 0xFA, 0xFC, 0xFD and 0xFE the number that belongs to them.

*0xFB* in the third form with mode 7: n tiles with up to 16 colours. Each starts with a byte:

| Byte | Meaning |
|---|---|
| below 0xF8 | it is the first of 16 plain pixels |
| 0xF8, 0xFF | the tile stays as it was |
| 0xF9, 0xFA | 3 or 4 colours: 4 bytes with 2 bits for each pixel, the lowest first, then the colours |
| 0xFB–0xFE | 5 to 8 colours: 6 bytes with 3 bits for each pixel, 3 bytes for two rows, the lowest first, then the colours |

The mode in version 4 is the kind of the last part 6 or 7. In version 5 it is 7 for the frames 9 and 11 and otherwise 6. From version 6 on it is 7 for the frame 11 and otherwise 6.

**Additions from version 6 on:**

- If the byte after c0 is 0xF8 or more, it isn't used up, and the tile is filled with c0.
- 0xF8 stands in front of a step and switches a set of 16 colours on or off. It is also switched off at the start of each row of tiles. Switching on takes a byte k. Below 16, the next 16 bytes are the new set, but only k of them are used up, and the rest is read again as the next steps. From 16 on, the set with the number k − 16 is taken. Each set that is switched on gets the next number, counted from 0 in each frame.
- While a set is on, a byte below 0xF8 holds two places in it: the lower half is c0, the upper half c1. If both halves are the same, the tile is filled. Otherwise a pattern follows.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: the `.Q` files in the [demo of Death Gate](https://archive.org/details/DeathGate_1020) are dated 31 October 1994
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
